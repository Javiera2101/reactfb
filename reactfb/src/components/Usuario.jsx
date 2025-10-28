import React, {useState, useEffect, Fragment} from "react";
import { db } from "../firebaseConfig.js";
import { collection, onSnapshot, addDoc } from "firebase/firestore";

export function Usuario(){
    const [usuarios, setUsuarios] = useState([]);
    const [nuevoUsuario, setNuevoUsuario] = useState("");
    useEffect(() => {
        const usuarioRef = collection(db, "usuarios");
        const unsubscribe = onSnapshot(usuarioRef, (snapshot) => {
            const usuariosData = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setUsuarios(usuariosData);
        });

        return () => unsubscribe();
    }, []);

    const agregarUsuario = async () => {
        if (nuevoUsuario.trim() === "") return;
        await addDoc(collection(db, "usuarios"), { nombre: nuevoUsuario });
        setNuevoUsuario("");
        alert("Usuario agregado exitosamente");
    }

    return (
        <Fragment>
            <div className="container">
                <h1 style={{textAlign: "center"}}>Lista de Usuarios</h1>
                <hr />
                <div className="input-group">
                    <input
                        value={nuevoUsuario}
                        onChange={(e) => setNuevoUsuario(e.target.value)}
                        className="form-control"
                        type="text"
                        placeholder="Ingrese nuevo usuario"></input>
                    <button onClick={agregarUsuario} className="btn btn-success">+</button>
                </div>

                <ul className="list-group mt-2">
                    {usuarios.map((usuario) => (
                        <li key={usuario.id}>{usuario.nombre}
                        </li>
                    ))}
                </ul>
            </div>
        </Fragment>
    );
}