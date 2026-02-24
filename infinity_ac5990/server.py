from flask import Flask, render_template, request, jsonify, url_for

#instance of Flask
app = Flask(__name__)

current_id = 4

#default sales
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

#clients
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

#welcome page
@app.route('/')
def welcome():
  return render_template('welcome.html')

#sales page
@app.route('/infinity')
def log_sales(name=None):
  return render_template('log_sales.html', sales=sales, clients=clients)

@app.route('/new_sale', methods=['GET', 'POST'])
#new sale method
def new_sale():

  global sales
  global current_id

  #get item form POST body
  request_sales = request.get_json()
  print(request_sales)
  salesperson = request_sales['salesperson']
  client = request_sales['client']
  reams = request_sales['reams']

  current_id += 1
  new_id = current_id

  #new sale object
  new_sales_entry = {
    "id": new_id,
    "salesperson": salesperson,
    "client": client,
    
  }