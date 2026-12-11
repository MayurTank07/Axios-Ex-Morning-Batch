const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const { randomUUID } = require("crypto");

const app = express();

app.use(cors());

// Upload folder location
const uploadFolder = path.join(
    __dirname,
    "src",
    "uploads",
    "images"
);

// Create folder if it does not exist
fs.mkdirSync(uploadFolder, { recursive: true });

// Supported image formats
const allowedTypes = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp"
};

// Configure Multer storage
const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadFolder);
    },

    filename: (req, file, cb) => {

        const extension = allowedTypes[file.mimetype];

        const fileName = randomUUID() + extension;

        cb(null, fileName);
    }
});

// Configure image upload
const upload = multer({

    storage: storage,

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {

        if (allowedTypes[file.mimetype]) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG and WEBP images are allowed!"));
        }
    }
});

// Make uploaded images accessible through URL
app.use(
    "/src/uploads/images",
    express.static(uploadFolder, {
        setHeaders: (res) => {
            res.setHeader("X-Content-Type-Options", "nosniff");
        }
    })
);

// POST API for uploading image
app.post(
    "/upload",
    upload.single("profilePhoto"),
    (req, res) => {

        if (!req.file) {
            return res.status(400).json({
                message: "No image selected!"
            });
        }

        const imagePath =
            `src/uploads/images/${req.file.filename}`;

        res.status(201).json({

            message: "Image Uploaded Successfully!",

            profilePhoto: imagePath

        });
    }
);

// Handle upload errors
app.use((err, req, res, next) => {

    res.status(400).json({
        message: err.message
    });

});

// Start server
app.listen(3001, () => {

    console.log("Image Upload Server is Running");
    console.log("http://localhost:3001");

});