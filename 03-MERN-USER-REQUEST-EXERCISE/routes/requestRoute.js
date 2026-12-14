const router = require('express').Router();
const c = require('../controller/requestController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const user = [protect, authorizeRoles('USER')];
const admin = [protect, authorizeRoles('ADMIN')];

router.post('/', user, c.create);
router.get('/my', user, c.getMine); // must stay above /:id
router.get('/', admin, c.getAll);
router.get('/:id', protect, c.getOne);
router.patch('/:id', protect, c.update);
router.patch('/:id/cancel', protect, c.cancel);
router.patch('/:id/status', admin, c.decide);

module.exports = router;
