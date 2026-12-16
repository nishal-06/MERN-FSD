const router = require("express").Router();
const c = require("../controller/requestController");
const { protect, requireRole } = require("../middleware/authMiddleware");

router.use(protect);
router.post("/", requireRole("USER"), c.create);
router.get("/my", requireRole("USER"), c.listMine); // must stay before /:id
router.get("/", requireRole("ADMIN"), c.listAll);
router.get("/:id", c.getOne);
router.patch("/:id", c.edit);
router.patch("/:id/submit", c.submit);
router.patch("/:id/cancel", c.cancel);
router.patch("/:id/status", requireRole("ADMIN"), c.decide);
router.delete("/:id", c.discard);

module.exports = router;
