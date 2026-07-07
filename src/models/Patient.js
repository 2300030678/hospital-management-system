class Patient {

  #patientId;
  #name;
  #age;
  #disease;
  #status;
  #doctor;

  constructor(patientId, name, age, disease) {
    this.#patientId = patientId;
    this.#name = name;
    this.#age = age;
    this.#disease = disease;
    this.#status = "DISCHARGED";
    this.#doctor = "Not Assigned";
  }

  getPatientId() {
    return this.#patientId;
  }

  getName() {
    return this.#name;
  }

  getAge() {
    return this.#age;
  }

  getDisease() {
    return this.#disease;
  }

  getStatus() {
    return this.#status;
  }

  getDoctor() {
    return this.#doctor;
  }

  admit() {
    if (this.#status === "ADMITTED") {
      throw new Error("Patient already admitted");
    }
    this.#status = "ADMITTED";
  }

  discharge() {
    if (this.#status === "DISCHARGED") {
      throw new Error("Patient already discharged");
    }
    this.#status = "DISCHARGED";
    this.#doctor = "Not Assigned";
  }

  assignDoctor(doctorName) {
    if (this.#status !== "ADMITTED") {
      throw new Error("Patient must be admitted first");
    }
    this.#doctor = doctorName;
  }

  // Read-only object for UI
  getDetails() {
    return {
      patientId: this.#patientId,
      name: this.#name,
      age: this.#age,
      disease: this.#disease,
      status: this.#status,
      doctor: this.#doctor
    };
  }
}

export default Patient;