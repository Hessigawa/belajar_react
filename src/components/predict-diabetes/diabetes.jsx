import React, {useState} from "react";
import axios from "axios";

export default function CreateDiabetes(){

    const[error, setError] = useState("")

    const [success, setSuccess] = useState("")

    // keep inputs as strings so trimming/validation is safe
    const [Pregnancies, setPregnancies] = useState("")
    const [Glucose, setGlucose] = useState("")
    const [BloodPressure, setBloodPressure] = useState("")
    const [SkinThickness, setSkinThickness] = useState("")
    const [Insulin, setInsulin] = useState("")
    const [BMI, setBMI] = useState("")
    const [DiabetesPedigreeFunction, setDiabetesPedigreeFunction] = useState("")
    const [Age, setAge] = useState("")

    const [isLoading, setIsLoading] = useState(false)
    const [prediction, setPrediction] = useState(null)

    

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")

        // Basic client-side validation: ensure no field is empty
        if(Pregnancies.trim() === "" || Glucose.trim() === "" || BloodPressure.trim() === "" || SkinThickness.trim() === "" || Insulin.trim() === "" || BMI.trim() === "" || DiabetesPedigreeFunction.trim() === "" || Age.trim() === ""){
            setError("Semua field harus diisi")

            return
        }

        try{
            setIsLoading(true)
            setPrediction(null)
        const response = await axios.post(
            "https://ds-model-production-085a.up.railway.app/predict",
            {
                Pregnancies : Pregnancies,
                Glucose : Glucose,
                BloodPressure : BloodPressure,
                SkinThickness : SkinThickness,
                Insulin : Insulin,
                BMI : BMI,
                DiabetesPedigreeFunction : DiabetesPedigreeFunction,
                Age : Age
            }
        );
            // successful responses may use 200 or 201 depending on the API
            if (response.status === 200 || response.status === 201) {
                setSuccess("Prediksi berhasil")

                // defensive parsing of the response. The model may return:
                // { prediction: 0|1, probability: 0.xx } or {result: ...}
                const data = response.data || {}

                let label = null
                let confidence = null

                if (typeof data.prediction !== 'undefined') {
                    label = (data.prediction === 1 || data.prediction === '1') ? 'Positif (Diabetes kemungkinan tinggi)' : 'Negatif (Kemungkinan rendah)'
                }
                if (typeof data.probability !== 'undefined') {
                    confidence = Number(data.probability)
                }

                // store raw response just in case
                setPrediction({ label, confidence, raw: data })

                // keep inputs intact so users can try other values — don't clear them automatically
            } else {
                setError("Gagal melakukan prediksi")
            }
    
        }catch( error ){
            setError("Terjadi kesalahan saat memprediksi — coba lagi")
            console.log(error)
        } finally {
            setIsLoading(false)
        }

        
        

    } 

    return(
            <div className="site-container" style={{maxWidth:720}}>
                <div className="panel">
                    <div className="d-flex justify-content-between align-items-center">
                        <h2 className="mb-0">Prediksi Diabetes</h2>
                    </div>

                    {error && <div className="alert alert-danger">{error}</div> }
                    {success && <div className="alert alert-success">{success}</div>}

                    <form onSubmit={handleSubmit} style={{marginTop:12}}>
                        <div className="form-row">
                            <label className="form-label">Pregnancies</label>
                            <input type="number" className="form-input" id="Pregnancies" value={Pregnancies} onChange={(e) => setPregnancies(e.target.value)} placeholder="Enter Pregnancies"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">Glucose</label>
                            <input type="number" className="form-input" id="Glucose" value={Glucose} onChange={(e) => setGlucose(e.target.value)} placeholder="Enter Glucose"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">BloodPressure</label>
                            <input type="number" className="form-input" id="BloodPressure" value={BloodPressure} onChange={(e) => setBloodPressure(e.target.value)} placeholder="Enter BloodPressure"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">SkinThickness</label>
                            <input type="number" className="form-input" id="SkinThickness" value={SkinThickness} onChange={(e) => setSkinThickness(e.target.value)} placeholder="Enter SkinThickness"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">Insulin</label>
                            <input type="number" className="form-input" id="Insulin" value={Insulin} onChange={(e) => setInsulin(e.target.value)} placeholder="Enter Insulin"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">BMI</label>
                            <input type="number" className="form-input" id="BMI" value={BMI} onChange={(e) => setBMI(e.target.value)} placeholder="Enter BMI"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">DiabetesPedigreeFunction</label>
                            <input type="number" className="form-input" id="DiabetesPedigreeFunction" value={DiabetesPedigreeFunction} onChange={(e) => setDiabetesPedigreeFunction(e.target.value)} placeholder="Enter DiabetesPedigreeFunction"/>
                        </div>
                        <div className="form-row">
                            <label className="form-label">Age</label>
                            <input type="number" className="form-input" id="Age" value={Age} onChange={(e) => setAge(e.target.value)} placeholder="Enter Age"/>
                        </div>

                        <button type="submit" className="btn-custom primary" disabled={isLoading}>{isLoading ? 'Memproses...' : 'Predict'}</button>
                    </form>
                </div>
                    {/* prediction result area */}
                    {prediction && (
                        <div className="predict-box" style={{marginTop:16}}>
                            <h3>Hasil Prediksi</h3>
                            {prediction.label ? (
                                <div className="d-flex align-items-center" style={{gap:12}}>
                                    <div className="badge" style={{background:'linear-gradient(135deg,var(--accent),#d4af37)', color:'#fff', padding:'8px 12px', borderRadius:10}}>{prediction.label}</div>
                                    {typeof prediction.confidence === 'number' && (
                                        <div style={{color:'var(--muted)'}}>Confidence: {(prediction.confidence*100).toFixed(1)}%</div>
                                    )}
                                    
                                </div>
                            ) : (
                                <div style={{color:'var(--muted)'}}>Server returned: <pre style={{display:'inline', margin:0}}>{JSON.stringify(prediction.raw)}</pre></div>
                            )}
                        </div>
                    )}
            </div>
        )

    

}