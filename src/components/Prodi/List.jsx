import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function List() {
  // state prodi untuk menyimpan data response API Fakultas
  const [prodi, setProdi] = useState([]);

  // panggil API Prodi menggunakan useEffect dan axios
  useEffect(() => {
    axios.get("https://project-apiif-3-b.vercel.app/api/api/prodi").then((response) => {
      console.log(response.data);
      setProdi(response.data.result);
    });
  }, []);

  // Fungsi untuk Menghapus Fakultas
  const handleDelete = (id, nama) => {
    Swal.fire({
      title: "Periksa Kembali",
      text: `Apakah kamu yakin ingin menghapus data: ${nama}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus aja!",
      cancelButtonText: "Batal",
    }) .then((result) => {
        if (result.isConfirmed) {
          // panggil axios delete
          axios.delete(`https://project-apiif-3-b.vercel.app/api/api/prodi/${id}`)
          .then((response) => {
            setProdi(prodi.filter((data) => data.id !== id));
            console.log(response.data.message);
            Swal.fire({
              title: "Terhapus!",
              text: `${response.data.message}`,
              icon: "Berhasil",
            });
          })
          .catch((error) => {
          Swal.fire({
          title: "Error!",
          text: `${error}`,
          icon: "Warning",
        });
      });
     }
   })
 }

  return (
    <div>
      <h2>List Program Studi</h2>
      <NavLink to="/prodi/create" className="btn btn-primary mb-3">
        Create
      </NavLink>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Nama Prodi</th>
            <th>Nama Fakultas</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {prodi.map((data) => (
            <tr key={data.id}>
              <td>{data.nama}</td>
              <td>{data.fakultas.nama}</td>
              <td>
                <button onClick={() => handleDelete(data.id, data.nama)} className="btn btn-danger btn-sm">Hapus</button>
                <NavLink to={`/fakultas/edit/${data.id}`} className="btn btn-warning btn-sm">Ubah</NavLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
