const router = require("express").Router();
const c = require("../controller/userController");
const { protect, authorizeRoles, ownProfileOrAdmin } = require("../middleware/authMiddleware");

router.get("/", protect, authorizeRoles("ADMIN"), c.getUsers);
router.get("/:id", protect, ownProfileOrAdmin, c.getUser);
router.patch("/:id", protect, ownProfileOrAdmin, c.updateUser);
router.delete("/:id", protect, authorizeRoles("ADMIN"), c.deleteUser);

module.exports = router;
