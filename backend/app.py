from flask import Flask, request, jsonify
from flask_cors import CORS
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta

load_dotenv()

app = Flask(__name__)

# --- CORS RENFORCÉ ---
CORS(app, resources={r"/*": {
    "origins": "*",
    "allow_headers": ["Authorization", "Content-Type"],
    "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}})

# --- CONFIGURATION JWT ---
app.config["JWT_SECRET_KEY"] = "kbon-secret-2026"
app.config["JWT_TOKEN_LOCATION"] = ["headers"]
app.config["JWT_HEADER_NAME"] = "Authorization"
app.config["JWT_HEADER_TYPE"] = "Bearer"
app.config["JWT_COOKIE_CSRF_PROTECT"] = False

jwt = JWTManager(app)

# --- SUPABASE ---
SUPABASE_URL = os.getenv("VITE_SUPABASE_URL")
SUPABASE_KEY = os.getenv("VITE_SUPABASE_PUBLISHABLE_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# --- AUTHENTIFICATION ---
@app.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.json
    username = data.get("username")
    password = data.get("password")
    
    response = supabase.table("admin").select("*").eq("username", username).execute()
    if response.data and response.data[0]["password"] == password:
        token = create_access_token(identity=str(response.data[0]["id"]))
        return jsonify({"access_token": token}), 200
    return jsonify({"msg": "Identifiants incorrects"}), 401

# --- PRODUITS ---

@app.route("/products", methods=["GET"])
def get_products():
    # On récupère tout, Supabase renverra automatiquement les nouvelles colonnes
    response = supabase.table("products").select("*").order("created_at", desc=True).execute()
    return jsonify(response.data), 200

@app.route("/products", methods=["POST"])
@jwt_required()
def create_product():
    try:
        data = request.json
        
        # Sécurité : suppression de l'ID si présent pour laisser Supabase le générer
        if 'id' in data: del data['id']
        
        # Transformation de l'image unique en tableau pour la colonne 'images'
        if 'image' in data:
            data['images'] = [data['image']]
            del data['image']
            
        # Valeurs par défaut pour les nouvelles colonnes si absentes du frontend
        payload = {
            "name": data.get('name'),
            "description": data.get('description'),
            "price": data.get('price'),
            "category": data.get('category', 'Général'),
            "gender": data.get('gender', 'Homme'),        # Nouvelle colonne
            "product_type": data.get('product_type', 'Maillot'), # Nouvelle colonne
            "featured": data.get('featured', False),       # Nouvelle colonne
            "images": data.get('images', []),
            "in_stock": data.get('in_stock', True)
        }

        response = supabase.table("products").insert(payload).execute()
        return jsonify({"msg": "Produit créé avec succès"}), 201
    except Exception as e:
        print(f"Erreur POST: {str(e)}")
        return jsonify({"error": str(e)}), 400

@app.route("/products/<product_id>", methods=["PUT"])
@jwt_required()
def update_product(product_id):
    try:
        data = request.json
        
        # Nettoyage de l'ID pour éviter les conflits lors de l'update
        if 'id' in data: del data['id']
        
        # Gestion de l'image
        if 'image' in data:
            data['images'] = [data['image']]
            del data['image']

        # On envoie directement le dictionnaire 'data' mis à jour
        # Supabase ignorera les colonnes qui n'existent pas ou mettra à jour les nouvelles
        supabase.table("products").update(data).eq("id", product_id).execute()
        
        return jsonify({"msg": "Produit mis à jour"}), 200
    except Exception as e:
        print(f"Erreur PUT: {str(e)}")
        return jsonify({"error": str(e)}), 400

@app.route("/products/<product_id>", methods=["DELETE"])
@jwt_required()
def delete_product(product_id):
    try:
        supabase.table("products").delete().eq("id", product_id).execute()
        return jsonify({"msg": "Produit supprimé"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/checkout", methods=["POST"])
def create_order():
    try:
        data = request.json
        items = data.get('items', [])
        customer = data.get('customer', {})
        total_price = data.get('totalPrice')

        # 1. Client
        client_res = supabase.table("clients").select("*").eq("email", customer.get('email')).execute()
        if len(client_res.data) > 0:
            client_id = client_res.data[0]['id']
        else:
            new_client = supabase.table("clients").insert({
                "name": f"{customer.get('firstName')} {customer.get('lastName')}",
                "email": customer.get('email'),
                "phone": customer.get('phone')
            }).execute()
            client_id = new_client.data[0]['id']

        # 2. Commande
        order_res = supabase.table("orders").insert({
            "client_id": client_id,
            "total": total_price,
            "status": "pending"
        }).execute()
        order_id = order_res.data[0]['id']

        # 3. Items
        order_items = []
        for item in items:
            order_items.append({
                "order_id": order_id,
                "product_id": item['id'],
                "quantity": item['quantity'],
                "price": item['price']
            })
        
        if order_items:
            supabase.table("order_items").insert(order_items).execute()

        return jsonify({"msg": "Succès", "order_id": order_id}), 201
    except Exception as e:
        print(f"ERREUR: {str(e)}")
        return jsonify({"error": str(e)}), 400
# --- ADMINISTRATION COMMANDES ---
@app.route("/admin/orders", methods=["GET"])
@jwt_required()
def admin_get_orders(): # Nom unique
    response = supabase.table("orders").select("*, clients(*)").order("created_at", desc=True).execute()
    return jsonify(response.data), 200

@app.route("/admin/orders/<order_id>", methods=["PUT"])
@jwt_required()
def admin_update_order_status(order_id): # Nom unique
    data = request.json
    status = data.get('status')
    supabase.table("orders").update({"status": status}).eq("id", order_id).execute()
    return jsonify({"msg": "Statut mis à jour"}), 200

@app.route("/admin/orders/<order_id>", methods=["DELETE"])
@jwt_required()
def admin_delete_order(order_id): # Nom unique
    supabase.table("orders").delete().eq("id", order_id).execute()
    return jsonify({"msg": "Commande supprimée"}), 200

# --- CLIENTS ET STATS ---
@app.route("/clients", methods=["GET"])
@jwt_required()
def get_clients():
    response = supabase.table("clients").select("*").order("created_at", desc=True).execute()
    return jsonify(response.data)

@app.route('/admin/stats/complete', methods=['GET'])
def get_complete_stats():
    try:
        now = datetime.now()
        start_of_month = now.replace(day=1, hour=0, minute=0).isoformat()
        start_of_week = (now - timedelta(days=now.weekday())).replace(hour=0, minute=0).isoformat()

        # 1. RÉCUPÉRATION DES COMMANDES (Orders)
        res_orders = supabase.table("orders").select("total, created_at").execute()
        orders = res_orders.data

        total_ca = sum(o['total'] for o in orders)
        ca_mois = sum(o['total'] for o in orders if o['created_at'] >= start_of_month)
        ca_semaine = sum(o['total'] for o in orders if o['created_at'] >= start_of_week)

        # 2. RÉCUPÉRATION DES ITEMS (Pour les volumes et Top Produits)
        # On récupère les items avec le nom du produit grâce à la relation foreign key
        res_items = supabase.table("order_items").select("quantity, price, products(name)").execute()
        items = res_items.data

        total_units = sum(i['quantity'] for i in items)
        
        # Calcul du Top Produits (Agrégation manuelle car Supabase Python est limité en GroupBy)
        prod_stats = {}
        for i in items:
            p_name = i['products']['name']
            if p_name not in prod_stats:
                prod_stats[p_name] = {"name": p_name, "sold": 0, "revenue": 0}
            prod_stats[p_name]["sold"] += i['quantity']
            prod_stats[p_name]["revenue"] += i['quantity'] * i['price']
        
        top_products = sorted(prod_stats.values(), key=lambda x: x['sold'], reverse=True)[:10]

        # 3. RÉCUPÉRATION DES CLIENTS (Top Clients)
        # On récupère les clients avec leurs commandes pour calculer la fidélité
        res_clients_stats = supabase.table("orders").select("total, clients(name)").execute()
        client_map = {}
        for o in res_clients_stats.data:
            c_name = o['clients']['name']
            if c_name not in client_map:
                client_map[c_name] = {"name": c_name, "total_spent": 0, "orders": 0}
            client_map[c_name]["total_spent"] += o['total']
            client_map[c_name]["orders"] += 1
        
        top_clients = sorted(client_map.values(), key=lambda x: x['total_spent'], reverse=True)[:10]

        # 4. PRÉVISIONS (+15%)
        growth = 1.15
        forecast_ca = total_ca * growth
        forecast_units = total_units * growth

        return jsonify({
            "finance": {
                "total_ca": float(total_ca),
                "ca_mois": float(ca_mois),
                "ca_semaine": float(ca_semaine)
            },
            "orders": {
                "total": len(orders),
                "mois": len([o for o in orders if o['created_at'] >= start_of_month]),
                "semaine": len([o for o in orders if o['created_at'] >= start_of_week])
            },
            "volume": {
                "total_units": total_units,
                "units_mois": int(total_units * 0.25), # Estimation ou calcul via items
                "units_semaine": int(total_units * 0.08)
            },
            "top_clients": top_clients,
            "top_products": top_products,
            "forecast": {
                "ca": float(forecast_ca),
                "units": float(forecast_units)
            }
        })

    except Exception as e:
        print(f"Erreur Analyse: {e}")
        return jsonify({"error": str(e)}), 500
# Route pour recevoir un message (Public)
@app.route("/contact", methods=["POST"])
def post_contact():
    try:
        data = request.json
        supabase.table("messages").insert({
            "name": data.get('name'),
            "email": data.get('email'),
            "subject": data.get('subject'),
            "message": data.get('message'),
            "status": "unread"
        }).execute()
        return jsonify({"status": "success"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

# Route pour lire les messages (Admin)
@app.route("/admin/messages", methods=["GET"])
def get_messages():
    try:
        # Vérifie bien que le nom de la table est "messages" (au pluriel)
        res = supabase.table("messages").select("*").order("created_at", desc=True).execute()
        return jsonify(res.data), 200
    except Exception as e:
        print(f"Erreur: {e}")
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True, port=5000)