import express from "express";
import pool from "../config/db.js";

const router = express.Router();

const INT32_MIN = -2147483648;
const INT32_MAX = 2147483647;

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function parsePhone(rawPhone) {
  if (rawPhone === undefined || rawPhone === null || rawPhone === "") {
    return { valid: true, value: null };
  }
  const phone = Number(rawPhone);
  if (!Number.isInteger(phone) || phone < INT32_MIN || phone > INT32_MAX) {
    return { valid: false, value: null };
  }
  return { valid: true, value: phone };
}

// GET /api/about - list all about entries
router.get("/", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT to_jsonb(about) AS data FROM about ORDER BY to_jsonb(about)->'id' ASC"
    );
    const columns = ["id", "phone", "address", "email", "web_page"];
    res.json(
      rows.map(({ data }) =>
        Object.fromEntries(
          columns
            .filter((column) => Object.hasOwn(data, column))
            .map((column) => [column, data[column]])
        )
      )
    );
  } catch (err) {
    next(err);
  }
});

// GET /api/about/:id - get one about entry by id
router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const { rows } = await pool.query(
      "SELECT id, phone, address, email, web_page FROM about WHERE id = $1",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /api/about - create a new about entry
router.post("/", async (req, res, next) => {
  try {
    const { phone, address = null, email = null } = req.body ?? {};
    const parsedPhone = parsePhone(phone);
    if (!parsedPhone.valid) {
      return res
        .status(400)
        .json({ error: "phone must be a valid 32-bit integer" });
    }

    const { rows } = await pool.query(
      `INSERT INTO about (phone, address, email)
       VALUES ($1, $2, $3)
       RETURNING id, phone, address, email`,
      [parsedPhone.value, address, email]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// PUT /api/about/:id - update an existing about entry
router.put("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const body = req.body ?? {};
    const updates = [];
    const values = [];

    if ("phone" in body) {
      const parsedPhone = parsePhone(body.phone);
      if (!parsedPhone.valid) {
        return res
          .status(400)
          .json({ error: "phone must be a valid 32-bit integer" });
      }
      values.push(parsedPhone.value);
      updates.push(`phone = $${values.length}`);
    }

    if ("address" in body) {
      values.push(body.address);
      updates.push(`address = $${values.length}`);
    }

    if ("email" in body) {
      values.push(body.email);
      updates.push(`email = $${values.length}`);
    }

    if (updates.length === 0) {
      return res
        .status(400)
        .json({ error: "Provide at least one field to update (phone, address, email)" });
    }

    values.push(id);
    const { rows } = await pool.query(
      `UPDATE about
       SET ${updates.join(", ")}
       WHERE id = $${values.length}
       RETURNING id, phone, address, email`,
      values
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/about/:id - delete an about entry
router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const { rows } = await pool.query(
      "DELETE FROM about WHERE id = $1 RETURNING id, phone, address, email",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }

    res.json({ message: "Record deleted", data: rows[0] });
  } catch (err) {
    next(err);
  }
});

export default router;
