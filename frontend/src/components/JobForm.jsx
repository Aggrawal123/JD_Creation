import React, { useState } from 'react';
import './JobForm.css'; // We will create this specific CSS file

const JobForm = () => {
    const [formData, setFormData] = useState({
        jobTitle: '',
        companyName: '',
        location: '',
        jobType: 'Full-time',
        experienceMin: '',
        experienceMax: '',
        salaryMin: '',
        salaryMax: '',
        jobDescription: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                job_title: formData.jobTitle,
                company_name: formData.companyName,
                location: formData.location,
                experience_min: formData.experienceMin,
                experience_max: formData.experienceMax,
                employment_type: formData.jobType,
                salary_min: formData.salaryMin,
                salary_max: formData.salaryMax
            };

            const response = await fetch('http://localhost:9090/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error('Failed to generate JD');
            }

            const data = await response.json();
            setFormData(prev => ({
                ...prev,
                jobDescription: data.jd
            }));

        } catch (error) {
            console.error("Error generating JD:", error);
            alert("Failed to generate JD. Please make sure all fields are filled.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="job-form-container">
            <h2 className="form-title">Post New Job</h2>
            <form className="job-form">
                <div className="form-group">
                    <label htmlFor="jobTitle">Job Title</label>
                    <input
                        type="text"
                        id="jobTitle"
                        name="jobTitle"
                        value={formData.jobTitle}
                        onChange={handleChange}
                        placeholder="e.g. Senior Software Engineer"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="companyName">Company Name</label>
                    <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Tech Corp"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Remote, New York, NY"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="jobType">Job Type</label>
                    <select
                        id="jobType"
                        name="jobType"
                        value={formData.jobType}
                        onChange={handleChange}
                    >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                        <option value="Temporary">Temporary</option>
                    </select>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Experience (Years)</label>
                        <div className="input-group">
                            <input
                                type="number"
                                name="experienceMin"
                                value={formData.experienceMin}
                                onChange={handleChange}
                                placeholder="Min"
                                min="0"
                            />
                            <input
                                type="number"
                                name="experienceMax"
                                value={formData.experienceMax}
                                onChange={handleChange}
                                placeholder="Max"
                                min="0"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Monthly Salary</label>
                        <div className="input-group">
                            <input
                                type="number"
                                name="salaryMin"
                                value={formData.salaryMin}
                                onChange={handleChange}
                                placeholder="Min"
                                min="0"
                            />
                            <input
                                type="number"
                                name="salaryMax"
                                value={formData.salaryMax}
                                onChange={handleChange}
                                placeholder="Max"
                                min="0"
                            />
                        </div>
                    </div>
                </div>

                <div className="form-description-row">
                    <div className="form-group description-group">
                        <label htmlFor="jobDescription">Job Description</label>
                        <textarea
                            id="jobDescription"
                            name="jobDescription"
                            value={formData.jobDescription}
                            onChange={handleChange}
                            placeholder="Enter the job description here..."
                            rows="6"
                        ></textarea>
                    </div>
                    <div className="action-button-container">
                        <button type="button" className="generate-btn" onClick={handleGenerate} disabled={loading}>
                            {loading ? 'Generating...' : 'Create AI JD'}
                            {!loading && <span className="btn-icon">✨</span>}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default JobForm;
