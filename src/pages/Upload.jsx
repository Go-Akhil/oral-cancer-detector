import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import './form.css';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false); // NEW

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file first');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      toast.error("You must be logged in to upload.");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true); // Show loading

    try {
      const response = await axios.post('http://localhost:8080/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      setData(response.data);
      toast.success('Prediction complete');
    } catch (error) {
      console.error('Upload error:', error.response?.data || error.message);
      toast.error('Upload failed.');
    } finally {
      setLoading(false); // Hide loading
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setData(null); // Reset result
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview(null);
    }
  };

  return (
    <div className="upload-page">
      <h1 className="main-heading">
        Automatic Detection of Oral Cancer in Smartphone-Based Images Using Deep Learning
      </h1>

      <div className="upload-container">
        <div className="upload-left">
          <div className="upload-box">
            <h2>Upload Image</h2>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <button onClick={handleUpload}>Upload</button>
          </div>

          {preview && (
            <div className="preview-box">
              <h3>Preview:</h3>
              <img src={preview} alt="Preview" width="250" />
            </div>
          )}

          {loading && (
            <div className="loading-box">
              <div className="spinner"></div>
              <p>Uploading and processing image...</p>
            </div>
          )}

          {data && !loading && (
            <div className="result-box">
              <h3>Prediction Result</h3>
              <p><strong>ID:</strong> {data.id}</p>
              <p><strong>Result:</strong> {data.result}</p>
              <p><strong>Uploaded At:</strong> {new Date(data.createdAt).toLocaleString()}</p>
              <img src={`http://localhost:8080/${data.imageurl}`} alt="Prediction" width="250" />
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="upload-right">
          <h2>About: Automatic Detection of Oral Cancer</h2>
          <p>This web application uses Deep Learning models to assist in the early detection of oral cancer. Users can upload oral cavity images from smartphones, and receive an instant prediction.</p>
          <ul>
            <li><strong>Smartphone-Compatible:</strong> No extra device needed.</li>
            <li><strong>Real-Time Results:</strong> Get predictions in seconds.</li>
            <li><strong>Easy to Use:</strong> Designed for patients and healthcare workers alike.</li>
          </ul>
          <p className="disclaimer"><strong>Disclaimer:</strong> This system is for educational and research purposes only. Always seek professional medical diagnosis.</p>
        </div>
      </div>
    </div>
  );
}

