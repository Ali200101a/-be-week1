/**
 * Mock data and endpoints for users resource
 */

const users = [
  {
    id: 1,
    username: 'johndoe',
    password: 'password1',
    email: 'johndoe@example.com',
  },
  {
    id: 2,
    username: 'janedoe',
    password: 'password2',
    email: 'janedoe@example.com',
  },
];

const withoutPassword = (user) => {
  const copy = {...user};
  delete copy.password;
  return copy;
};

const getUsers = (req, res) => {
  res.json(users.map(withoutPassword));
};

const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({error: 'user not found'});
  }

  res.json(withoutPassword(user));
};

const postUser = (req, res) => {
  const {username, password, email} = req.body;

  if (!username || !password || !email) {
    return res.status(400).json({error: 'missing fields'});
  }

  const newId = users.length + 1;
  users.push({id: newId, username, password, email});

  res.status(201).json({message: 'user added', id: newId});
};

const postLogin = (req, res) => {
  const {username, password} = req.body;

  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(404).json({error: 'user not found'});
  }

  if (user.password !== password) {
    return res.status(403).json({error: 'wrong password'});
  }

  res.json({message: 'login ok', user: withoutPassword(user)});
};

const putUserById = (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({error: 'user not found'});
  }

  users[index] = {...users[index], ...req.body};
  res.json({message: 'user updated'});
};

const deleteUserById = (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({error: 'user not found'});
  }

  users.splice(index, 1);
  res.json({message: 'user deleted'});
};

export {
  getUsers,
  getUserById,
  postUser,
  postLogin,
  putUserById,
  deleteUserById,
};
