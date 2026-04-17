from flask import Flask, render_template, request, jsonify
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)

# MongoDB Connection
client = MongoClient('mongodb://localhost:27017/')
db = client['inventory_db']
products_collection = db['products']

@app.route('/')
def home():
    return render_template('index.html')

# CREATE & READ
@app.route('/products', methods=['GET', 'POST'])
def manage_products():
    if request.method == 'POST':
        data = request.json
        products_collection.insert_one(data)
        return jsonify({"msg": "Product Added!"})
    
    # GET all products
    all_products = list(products_collection.find())
    for p in all_products:
        p['_id'] = str(p['_id'])
    return jsonify(all_products)

# UPDATE & DELETE
@app.route('/products/<id>', methods=['PUT', 'DELETE'])
def update_delete(id):
    if request.method == 'PUT':
        data = request.json
        products_collection.update_one({'_id': ObjectId(id)}, {'$set': data})
        return jsonify({"msg": "Stock Updated!"})
    
    if request.method == 'DELETE':
        products_collection.delete_one({'_id': ObjectId(id)})
        return jsonify({"msg": "Product Deleted!"})

if __name__ == '__main__':
    app.run(debug=True)