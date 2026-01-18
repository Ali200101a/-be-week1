# Fake REST API (week1)

Run the server:

```bash
npm install
npm start
```

Development (auto-reload):

```bash
npm run dev
```

Examples:

- Read all items:
```bash
curl -i http://localhost:3000/items
```

- Read single item:
```bash
curl -i http://localhost:3000/items/1
```

- Create item:
```bash
curl -i -X POST -H "Content-Type: application/json" -d '{"name":"Gamma"}' http://localhost:3000/items
```

- Delete item (success):
```bash
curl -i -X DELETE http://localhost:3000/items/1
```

- Delete item (simulated server error):
```bash
curl -i -X DELETE http://localhost:3000/items/999
```

- Modify item (success):
```bash
curl -i -X PUT -H "Content-Type: application/json" -d '{"name":"Delta"}' http://localhost:3000/items/2
```

- Modify item (simulated server error):
```bash
curl -i -X PUT -H "Content-Type: application/json" -d '{"name":"X"}' http://localhost:3000/items/888
```

- Unknown route (404):
```bash
curl -i http://localhost:3000/unknown
```
