from flask import Flask, render_template, request, jsonify, url_for

app = Flask(__name__)

current_id = 4

sales = [
  {
    "id": 1,
    "salesperson": "James D. Halpert",
    "client": "Shake Shack",
    "reams": 100
  },
  {
    "id": 2,
    "salesperson": "Stanley Hudson",
    "client": "Toast",
    "reams": 400
  },
  {
    "id": 3,
    "salesperson": "Michael G. Scott",
    "client": "Computer Science Department",
    "reams": 1000
  }
]

clients = [
  "Shake Shack",
  "Toast",
  "Computer Science Department",
  "Teacher's College",
  "Starbucks",
  "Subsconsious",
  "Flat Top",
  "Joe's Coffee",
  "Max Caffe",
  "Nussbaum & Wu",
  "Taco Bell",
]

@app.route('/')
def welcome():
  return render_template('welcome.html')

@app.route('/infinity')
def log_sales():
  return render_template('log_sales.html', sales=sales, clients=clients)

@app.route('/save_sale', methods=['POST'])
def save_sale():
  global sales, clients, current_id

  data = request.get_json()
  current_id += 1

  new_sale = {
    "id": current_id,
    "salesperson": data['salesperson'],
    "client": data['client'],
    "reams": data['reams']
  }

  sales.insert(0, new_sale)

  if data['client'] not in clients:
    clients.append(data['client'])

  return jsonify(sales=sales, clients=clients)

@app.route('/delete_sale', methods=['POST'])
def delete_sale():
  global sales

  data = request.get_json()
  sale_id = data['id']

  sales = [s for s in sales if s['id'] != sale_id]

  return jsonify(sales=sales)