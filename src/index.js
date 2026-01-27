import express from 'express';
import {
  deleteItemById,
  getItemById,
  getItems,
  postNewItem,
  putItemById,
} from './items.js';

import {
  getUsers,
  getUserById,
  putUserById,
  deleteUserById,
  postLogin,
  postUser,
} from './users.js';

const hostname = '127.0.0.1';
const app = express();
const port = 3000;

app.use(express.json());
app.use('/', express.static('public'));

app.get('/api', (req, res) => {
  res.send('This is dummy items API!');
});

// Items
app.get('/api/items', getItems);
app.get('/api/items/:id', getItemById);
app.put('/api/items/:id', putItemById);
app.delete('/api/items/:id', deleteItemById);
app.post('/api/items', postNewItem);

// Users
app.get('/api/users', getUsers);
app.get('/api/users/:id', getUserById);
app.put('/api/users/:id', putUserById);
app.delete('/api/users/:id', deleteUserById);

app.post('/api/users', postUser);
app.post('/api/users/login', postLogin);

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
