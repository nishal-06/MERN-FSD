const router = require('express').Router();
const c = require('../controller/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const admin = [protect, authorizeRoles('ADMIN')];

router.get('/', admin, c.getUsers);
router.get('/:id', admin, c.getUser);
router.get('/:id/requests', admin, c.getUserRequests);
router.delete('/:id', admin, c.deleteUser);

module.exports = router;
