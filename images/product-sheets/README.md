# Product photography inbox

Upload square 6×6 sheets at least 1200 × 1200 pixels, without borders or labels. Each sheet requires a JSON file containing `image` (exact filename) and `skus` (36 entries in left-to-right, top-to-bottom order; null for unused cells). Commit the JSON manifest before uploading the PNG. PNG uploads to main automatically trigger Import Product Photography; manual runs are also supported. Output is committed to a review branch. Existing SKU images are preserved.
