import React, {useState} from "react";
import axios from "axios";

export default function createFakultas() {
    // Inisialisasi state untuk menyimpan nama fakultas
    const [namaFakultas, setNamaFakultas] = useState("");
    // Inisialisasi state untuk menyimpan pesan error
    const [error, setError] = useState("");
     // Inisialisasi state untuk menyimpan pesan sukses
    const [success, setSuccess] = useState("");

    // fungsi yang akan dijalankan saat form disubmit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (namaFakultas.trim() === "") {
            setError("Nama Fakultas is Required");
            return;
        }
        try {
    const response = await axios.post(
        "https://project-apiif-3-b.vercel.app/api/api/fakultas",
        {
            nama : namaFakultas,
        }
    );

    if (response.status === 201) {
        setSuccess("Fakultas created successfully!");
        setNamaFakultas("");
    } else {
        setError("Failed to create fakultas");
    }
} catch (error) {
    setError("An error occured while creating fakultas");
}
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Create Fakultas</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">
                        Nama Fakultas
                    </label>
                    <input 
                    type="text" className="form-control" id="namaFakultas"
                    value={namaFakultas}
                    onChange={(e) => setNamaFakultas(e.target.value)}
                    placeholder="Enter Fakultas Name"
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Create
                </button>
            </form>
        </div>
    );
}