import express from "express";

const app = express();
const port = 3000;
const hostname = "127.0.0.1";

app.use(express.json());

const validateInventoryData = (req, res, next) => {
    if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
        const { qty_stock, price } = req.body;

        if (
            isNaN(qty_stock) || 
            !Number.isInteger(Number(qty_stock)) ||
            Number(qty_stock) < 0 
        ) {
            return res.status(400).send({
                message: "Validasi Gagal: qty_stock wajib bertipe integer dan bernilai >= 0."
            });
        }

        if (
            isNaN(price) || 
            !Number.isInteger(Number(price)) ||
            Number(price) < 1000
        ) {
            return res.status(400).send({
                message: "Validasi Gagal: price wajib bertipe integer dan bernilai >= 1000."
            });
        }
    }
    
    next(); 
};

app.post('/inventory', validateInventoryData, (req, res) => {
    res.status(201).send({
        status: "Success",
        message: "Data inventaris berhasil ditambahkan (Validasi OK)."
    });
});

app.put('/inventory/:id', validateInventoryData, (req, res) => {
    res.send({
        status: "Success",
        message: `Item ID ${req.params.id} berhasil diperbarui (Validasi OK).`
    });
});

app.patch('/inventory/:id', validateInventoryData, (req, res) => {
    res.send({
        status: "Success",
        message: `Item ID ${req.params.id} sebagian data berhasil diperbarui (Validasi OK).`
    });
});

app.get('/inventory', (req, res) => {
    res.send("Halaman menampilkan semua data inventaris.");
});

app.listen(port, hostname, () => {
    console.log(`Server berjalan di http://${hostname}:${port}`);
});