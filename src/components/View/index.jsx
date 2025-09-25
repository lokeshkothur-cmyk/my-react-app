import {useState, useEffect} from 'react'
import { FaUserCircle } from "react-icons/fa";

import './index.css';

function View() {
    const [patients, setPatients] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({
        name: "",
        city: "",
        age: "",
        gender: "male",
        height: "",
        weight: ""
    });
    const [successMsg, setSuccessMsg] = useState("");
    const [editIdx, setEditIdx] = useState(null);
    const [editForm, setEditForm] = useState({
        name: "",
        city: "",
        age: "",
        gender: "male",
        height: "",
        weight: ""
    });
    const [showEditModal, setShowEditModal] = useState(false);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleDelete = idx => {
        const patientId = patients.length > 9 ? "P0" + String(idx + 1) : "P00" + String(idx + 1);
        fetch(`http://localhost:8000/delete/${patientId}`, {
            method : "DELETE"
        })
        .then(response => {
            if (response.ok) {
                setSuccessMsg("Patient details deleted successfully!");
                fetch("http://localhost:8000/view")
                    .then(response => response.json())
                    .then(data => setPatients(data))
                setTimeout(() => setSuccessMsg(""), 2000)
            } else {
                setSuccessMsg("Error while deleting patient details. Please try again.");
            }
        })
        .catch(() => setSuccessMsg("Error while deleting patient details. Please try again."));
    } 

    const handleEditBtn = (idx) => {
        const patient = patients[idx];
        setEditIdx(idx)
        setEditForm({
            name : patient.name,
            city : patient.city,
            age : patient.age,
            gender : patient.gender,
            height : patient.height,
            weight : patient.weight
        });
        setShowEditModal(true);
    }

    const handleEditChange = e => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value });
    };

    const handleEditSubmit = async e => {
        e.preventDefault();
        const patientId = patients.length > 9 ? "P0" + String(editIdx + 1) : "P00" + String(editIdx + 1);
        const updatedPatient = {
            name : editForm.name,
            city : editForm.city,
            age : Number(editForm.age),
            gender : editForm.gender,
            height : Number(editForm.height),
            weight : Number(editForm.weight)
        }
        try {
            console.log(patients[editIdx])
            const response = await fetch(`http://localhost:8000/edit/${patientId}`, {
                method : "PUT",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify(updatedPatient)
            })
            if (response.ok) {
                setSuccessMsg("Patient details updated successfully!");
                setShowEditModal(false);
                fetch("http://localhost:8000/view")
                    .then(response => response.json())
                    .then(data => setPatients(data))
                setTimeout(() => setSuccessMsg(""), 2000)
            } else {
                setSuccessMsg("Error while updating patient details. Please try again.");
            }
        } catch {
            setSuccessMsg("Error while updating patient details. Please try again.");
        }
    }

    const handleSubmit = async e => {
        e.preventDefault();
        const newPatient = {
            id : (patients.length > 9 ? "P0" + String(patients.length + 1) : "P00" + String(patients.length + 1)),
            name : form.name,
            city : form.city,
            age : Number(form.age),
            gender : form.gender,
            height : Number(form.height),
            weight : Number(form.weight)
        };
        try {
            const response =  await fetch("http://localhost:8000/create_patient", {
                method : "POST",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify(newPatient)
            })
            if (response.ok) {
                setSuccessMsg("Patient details added successfully!");
                setShowModal(false);
                fetch("http://localhost:8000/view")
                    .then(response => response.json())
                    .then(data => setPatients(data))
                setForm({
                    name: "",
                    city: "",
                    age: "",
                    gender : "male",
                    height: "",
                    weight: ""
                })
                setTimeout(() => setSuccessMsg(""), 2000)
            } else {
                setSuccessMsg("Error while adding patient details. Please try again.");
            }
        } catch {
            setSuccessMsg("Error while adding patient details. Please try again.");
        }
    }

    useEffect(() => {
        fetch("http://localhost:8000/view")
            .then(response => response.json())
            .then(data => setPatients(data))
            .catch(err => console.error("Error fetching patients:", err));
    }, []);

    return (
        <div className="patients-list">
            <h1>{`Patient Details (${patients.length})`}</h1>
            {patients.length === 0 ? (
                <p className='records-error-msg'>No patient records found.</p>
            ) : (
                <ul className='patient-list-container'>
                    {patients.map((patient, idx) => (
                        <li key = {idx} className='patient-list-item edit-delete-hover'>
                            <FaUserCircle className="user-icon" />
                            <h2>{`${patient.name} (${patient.gender[0].toUpperCase()})`}</h2>
                            <p>City : {patient.city}</p>
                            <p>Age : {patient.age}</p>
                            <p>Ht : {patient.height}, Wt : {patient.weight}</p>
                            <button type = "button" className='edit-btn' onClick = {() => handleEditBtn(idx)}>Edit</button>
                            <button type = "button" className='delete-btn' onClick = {() => handleDelete(idx)}>Delete</button>
                        </li>
                    ))}
                </ul>
            )}
            <button type = "button" className='add-btn' onClick = {() => setShowModal(true)}>Add New patient Details</button>
            {successMsg && <div className="success-msg">{successMsg}</div>}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button 
                            type="button" 
                            className="close-btn" 
                            onClick={() => setShowModal(false)}
                        >
                            &times;
                        </button>
                        <h2>Add Patient</h2>
                        <form onSubmit={handleSubmit} className="add-patient-form">
                            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                            <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
                            <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required min="0" />
                            <select name="gender" value={form.gender} onChange={handleChange} required>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="others">Others</option>
                            </select>
                            <input name="height" type="number" step="0.01" placeholder="Height (m)" value={form.height} onChange={handleChange} required min="0" />
                            <input name="weight" type="number" step="0.01" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} required min="0" />
                            
                            <div style={{display: "flex", alignSelf : "center", gap: "10px", marginTop: "10px"}}>
                                <button type="submit" className="add-btn">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showEditModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button 
                            type="button" 
                            className="close-btn" 
                            onClick={() => setShowEditModal(false)}
                        >
                            &times;
                        </button>
                        <h2>Edit Patient</h2>
                        <form onSubmit={handleEditSubmit} className="add-patient-form">
                            <input name="name" placeholder="Name" value={editForm.name} onChange={handleEditChange} required />
                            <input name="city" placeholder="City" value={editForm.city} onChange={handleEditChange} required />
                            <input name="age" type="number" placeholder="Age" value={editForm.age} onChange={handleEditChange} required min="0" />
                            <select name="gender" value={editForm.gender} onChange={handleEditChange} required>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="others">Others</option>
                            </select>
                            <input name="height" type="number" step="0.01" placeholder="Height (m)" value={editForm.height} onChange={handleEditChange} required min="0" />
                            <input name="weight" type="number" step="0.01" placeholder="Weight (kg)" value={editForm.weight} onChange={handleEditChange} required min="0" />
                            <div style={{display: "flex", alignSelf : "center", gap: "10px", marginTop: "10px"}}>
                                <button type="submit" className="add-btn">Update</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default View;