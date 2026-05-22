import { useState } from "react";

const categoryOptions = [
  "Headache",
  "Chest pain",
  "Abdominal pain",
  "Breathing problem",
  "Skin rash",
  "General fever",
  "Fatigue",
  "Other",
];

const emergencyFlags = [
  "Severe chest pain or pressure",
  "Sudden difficulty breathing",
  "Heavy bleeding",
  "Sudden weakness or confusion",
  "Severe abdominal pain",
];

const severityOptions = ["Mild", "Moderate", "Severe"];
const durationOptions = ["Less than 24 hours", "1–3 days", "More than 3 days"];

const getSymptomOptions = (category) => {
  switch (category) {
    case "Headache":
      return [
        "Throbbing",
        "Pressure",
        "One-sided pain",
        "Sensitivity to light",
        "Fatigue",
      ];
    case "Chest pain":
      return [
        "Tightness",
        "Sharp pain",
        "Burning",
        "Pain with breathing",
        "Fatigue",
      ];
    case "Abdominal pain":
      return [
        "Cramping",
        "Sharp pain",
        "Bloating",
        "Pain after eating",
        "Fatigue",
      ];
    case "Breathing problem":
      return [
        "Shortness of breath",
        "Wheezing",
        "Cough",
        "Chest tightness",
        "Fatigue",
      ];
    case "Skin rash":
      return ["Itchy rash", "Blisters", "Red patches", "Swelling", "Fatigue"];
    case "General fever":
      return [
        "Fever with chills",
        "Mild fever",
        "Sweating",
        "Body aches",
        "Fatigue",
      ];
    case "Fatigue":
      return [
        "Low energy",
        "Difficulty concentrating",
        "Muscle weakness",
        "Sleepiness",
        "Fatigue",
      ];
    default:
      return ["Pain", "Nausea", "Dizziness", "Fatigue"];
  }
};

const genderOptions = ["Female", "Male", "Prefer not to say"];

const getAdvice = ({ category, severity, duration, emergencySelections }) => {
  if (emergencySelections.length > 0) {
    return {
      title: "Seek urgent care",
      message:
        "You selected one or more emergency symptoms. Please get medical attention right away or contact emergency services.",
      level: "high",
    };
  }

  if (category === "Chest pain" && severity === "Severe") {
    return {
      title: "See a clinician now",
      message:
        "Severe chest pain should be evaluated by a healthcare professional as soon as possible.",
      level: "high",
    };
  }

  if (severity === "Severe" || duration === "More than 3 days") {
    return {
      title: "Schedule medical review",
      message:
        "Your symptoms may require a doctor’s evaluation. Book an appointment or contact your medical provider.",
      level: "medium",
    };
  }

  return {
    title: "Self-care may be appropriate",
    message:
      "Your symptoms appear mild. Monitor how you feel, rest, stay hydrated, and seek care if symptoms worsen.",
    level: "low",
  };
};

const getSuggestedTests = ({ category, symptoms, severity, age }) => {
  // Basic mapping of likely useful blood tests based on selected category/symptoms.
  // These are suggestions to discuss with a clinician, not diagnostic instructions.
  const tests = [];

  const has = (needle) => symptoms && symptoms.includes(needle);

  if (category === "Chest pain") {
    tests.push({
      name: "Cardiac troponin",
      reason: "Evaluate for possible cardiac injury",
    });
    tests.push({
      name: "Full Blood Count (FBC)",
      reason: "Assess for anaemia or infection",
    });
    tests.push({
      name: "C-Reactive Protein (CRP)",
      reason: "Inflammation/infection marker",
    });
    return tests;
  }

  if (category === "Abdominal pain") {
    tests.push({
      name: "Liver Function Tests (LFTs)",
      reason: "Assess liver-related causes",
    });
    tests.push({ name: "Amylase/Lipase", reason: "Assess for pancreatitis" });
    tests.push({
      name: "Full Blood Count (FBC)",
      reason: "Detect infection or bleeding",
    });
    return tests;
  }

  if (category === "Breathing problem") {
    tests.push({
      name: "Full Blood Count (FBC)",
      reason: "Look for infection or anaemia",
    });
    tests.push({
      name: "C-Reactive Protein (CRP)",
      reason: "Inflammation or infection marker",
    });
    tests.push({
      name: "D-dimer",
      reason: "If concern for blood clot (discuss with clinician)",
    });
    return tests;
  }

  if (category === "General fever" || has("Fever with chills")) {
    tests.push({
      name: "Full Blood Count (FBC)",
      reason: "Assess for infection",
    });
    tests.push({
      name: "C-Reactive Protein (CRP)",
      reason: "Measure inflammation",
    });
    tests.push({
      name: "Blood cultures",
      reason: "If systemic infection is suspected (clinician decision)",
    });
    return tests;
  }

  // Headache, skin rash, other or default
  tests.push({
    name: "Full Blood Count (FBC)",
    reason: "General screening for infection/anaemia",
  });
  tests.push({
    name: "Thyroid function (TSH)",
    reason: "Thyroid-related causes (if relevant)",
  });
  tests.push({
    name: "C-Reactive Protein (CRP)",
    reason: "Inflammation marker",
  });
  return tests;
};

const NewComponent = () => {
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [genderError, setGenderError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [category, setCategory] = useState("");
  const [symptoms, setSymptoms] = useState([]);
  const [severity, setSeverity] = useState("");
  const [duration, setDuration] = useState("");
  const [emergencySelections, setEmergencySelections] = useState([]);

  const symptomOptions = getSymptomOptions(category);
  const result = getAdvice({
    category,
    severity,
    duration,
    emergencySelections,
  });
  const suggestedTests = getSuggestedTests({
    category,
    symptoms,
    severity,
    age,
  });

  const handleEmergencyChange = (flag) => {
    setEmergencySelections((current) =>
      current.includes(flag)
        ? current.filter((item) => item !== flag)
        : [...current, flag],
    );
  };

  const handleNext = () => {
    // Inline validation for demographics
    let hasError = false;
    if (!gender) {
      setGenderError("Please select your gender");
      hasError = true;
    }
    const ageNum = age === "" ? NaN : Number(age);
    if (isNaN(ageNum) || ageNum < 0 || ageNum > 99) {
      setAgeError("Please enter a valid age (0–99)");
      hasError = true;
    }
    if (hasError) return;

    if (step === 1 && !category) return;
    if (step === 2 && symptoms.length === 0) return;
    if (step === 3 && !severity) return;
    if (step === 4 && !duration) return;

    setStep((current) => current + 1);
  };

  const handleBack = () => {
    setStep((current) => Math.max(1, current - 1));
  };

  const handleRestart = () => {
    setStep(1);
    setGender("");
    setAge("");
    setGenderError("");
    setAgeError("");
    setCategory("");
    setSymptoms([]);
    setSeverity("");
    setDuration("");
    setEmergencySelections([]);
  };

  return (
    <section className="symptom-checker">
      <div className="checker-header">
        <h2>Symptom checker</h2>
        <p>Walk through the questions and get an easy recommendation.</p>
      </div>

      <div className="demographic-fields">
        <label>
          Gender
          <select
            required
            value={gender}
            onChange={(event) => {
              setGender(event.target.value);
              setGenderError("");
            }}
          >
            <option value="">Select gender</option>
            {genderOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {genderError && <div className="field-error">{genderError}</div>}
        </label>

        <label>
          Age
          <input
            type="number"
            min="0"
            max="99"
            required
            value={age}
            onChange={(event) => {
              setAge(event.target.value);
              setAgeError("");
            }}
            placeholder="Enter age"
          />
          {ageError && <div className="field-error">{ageError}</div>}
        </label>
      </div>

      {step <= 4 ? (
        <div className="checker-step">
          {step === 1 && (
            <>
              <h3>1. Pick the area that best matches your symptoms</h3>
              <div className="option-list">
                {categoryOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      option === category ? "option selected" : "option"
                    }
                    onClick={() => {
                      setCategory(option);
                      setSymptoms([]);
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3>2. Choose the symptoms that best describe how you feel</h3>
              <div className="option-list">
                {symptomOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      symptoms.includes(option) ? "option selected" : "option"
                    }
                    onClick={() => {
                      setSymptoms((current) =>
                        current.includes(option)
                          ? current.filter((item) => item !== option)
                          : [...current, option],
                      );
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3>3. How would you rate your symptom severity?</h3>
              <div className="option-list">
                {severityOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      option === severity ? "option selected" : "option"
                    }
                    onClick={() => setSeverity(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h3>4. How long have you had this symptom?</h3>
              <div className="option-list">
                {durationOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      option === duration ? "option selected" : "option"
                    }
                    onClick={() => setDuration(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="step-actions">
            <button
              type="button"
              className="secondary"
              onClick={handleBack}
              disabled={step === 1}
            >
              Back
            </button>
            <button type="button" onClick={handleNext}>
              {step === 4 ? "See recommendation" : "Next"}
            </button>
          </div>
        </div>
      ) : (
        <div className="checker-result">
          <h3>{result.title}</h3>
          <p>{result.message}</p>
          <div className="summary-box">
            <strong>Your answers</strong>
            <ul>
              <li>Gender: {gender || "Not specified"}</li>
              <li>Age: {age || "Not specified"}</li>
              <li>Category: {category || "Not selected"}</li>
              <li>
                Symptoms:{" "}
                {symptoms.length > 0 ? symptoms.join(", ") : "Not selected"}
              </li>
              <li>Severity: {severity || "Not selected"}</li>
              <li>Duration: {duration || "Not selected"}</li>
              <li>
                Emergency flags:{" "}
                {emergencySelections.length > 0
                  ? emergencySelections.join(", ")
                  : "None"}
              </li>
            </ul>
          </div>

          <div className="test-suggestions">
            <h4>Suggested blood tests</h4>
            <p>
              Discuss these options with a healthcare professional; they can
              advise which are appropriate.
            </p>
            <ul className="test-list">
              {suggestedTests.map((t) => (
                <li key={t.name} className="test-item">
                  <strong>{t.name}:</strong> {t.reason}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" onClick={handleRestart} className="primary">
            Start again
          </button>
        </div>
      )}

      {step === 5 ? null : (
        <div className="emergency-checklist">
          <h4>Emergency symptoms (optional)</h4>
          <p>Select any urgent symptoms you have noticed.</p>
          <div className="flag-list">
            {emergencyFlags.map((flag) => (
              <label key={flag} className="flag-item">
                <input
                  type="checkbox"
                  checked={emergencySelections.includes(flag)}
                  onChange={() => handleEmergencyChange(flag)}
                />
                {flag}
              </label>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default NewComponent;
