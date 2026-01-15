import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

export default function EditProdi() {
  const { id } = useParams(); // Ambil parameter if dari URL
  const navigate = useNavigate(); // Hook untuk navigasi programatis

  // Inisialisasi state untuk menyimpan nama fakultas
  const [namaProdi, setNamaProdi] = useState("");
  // Inisialisasi state untuk menyimpan pesan error
  const [error, setError] = useState("");
  // Inisialisasi state untuk menyimpan pesan sukses
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // Fungsi untuk mengambil data fakultas berdasarkan ID
    axios
      .get(`https://project-apiif-3-b.vercel.app/api/api/prodi/${id}`)
      .then((response) => {
        console.log(response.data);
        setNamaProdi(response.data.result.nama); //
      })
      .catch((error) => {
        setError("Failed to fetch prodi data");
      });
  }, [id]);

  // fungsi yang akan dijalankan saat form disubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (namaProdi.trim() === "") {
      setError("Nama Prodi is Required");
      return;
    }
    try {
      // Melakukan HTTP Patch request untuk mengupdate data Fakultas
      const response = await axios.patch(
        `https://project-apiif-3-b.vercel.app/api/api/fakultas/${id}`, // Endpoint API yang dituju
        {
          namaProdi // Data yang dikirim berupa objek JSON dengan properti nama
        }
      );
      // Jika response HTTP status 200 (OK), berarti berhasil
      if (response.status === 200) {
        Swal.fire({
          title: "Berhasil!",
          text: `Prodi updated successfully!`,
          icon: "success",
        });
        navigate("/prodi"); // Navigasi kembali ke halaman list fakultas
      } else {
        setError("Failed to create prodi");
      }
    } catch (error) {
      setError("An error occured while creating prodi");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Edit Prodi</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nama Prodi</label>
          {/*input untuk nama fakultas dengan class bootstrap */}
          <input
            type="text"
            className="form-control"
            id="nama"
            value={namaProdi} // Nilai input disimpan di state nama
            onChange={(e) => setNamaProdi(e.target.value)} // Update state saat input berubah
            placeholder="Enter Prodi Name" // Placeholder teks untuk input
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
}