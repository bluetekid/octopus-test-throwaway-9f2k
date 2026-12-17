function getUser(id) {
  const q = "SELECT * FROM users WHERE id = '" + id + "'";
  return db.query(q);
}
module.exports = { getUser };
