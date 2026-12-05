(() => {
    const DATA_KEY = "mits-admission-fields-v1";
    const DATABASE_NAME = "mits-admission-uploads-v1";
    const FILE_STORE = "uploads";
    const MAX_IMAGE_BYTES = 1024 * 1024;
    const uploadNames = [
        "student_photo",
        "student_signature",
        "class_10_marksheet",
        "class_12_marksheet",
        "entrance_exam_scorecard"
    ];
    const uploadLabels = {
        student_photo: "Photo",
        student_signature: "Signature",
        class_10_marksheet: "Class 10 Marksheet",
        class_12_marksheet: "Class 12 Marksheet",
        entrance_exam_scorecard: "Entrance Exam Scorecard"
    };
    const citiesByState = {
        "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore", "Kurnool", "Kakinada", "Anantapur", "Eluru", "Kadapa", "Ongole", "Rajamahendravaram", "Srikakulam"],
        "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tawang", "Ziro", "Bomdila", "Changlang", "Namsai", "Roing", "Tezu"],
        "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Tezpur", "Tinsukia", "Bongaigaon", "Goalpara", "Karimganj", "North Lakhimpur", "Sivasagar"],
        "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga", "Purnia", "Ara", "Begusarai", "Bettiah", "Bihar Sharif", "Katihar", "Chapra"],
        "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba", "Durg", "Jagdalpur", "Ambikapur", "Dhamtari", "Mahasamund", "Raigarh", "Rajnandgaon"],
        "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda", "Canacona", "Cuncolim", "Pernem", "Quepem", "Sanquelim", "Valpoi"],
        "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Anand", "Bharuch", "Bhuj", "Junagadh", "Mehsana", "Morbi", "Porbandar", "Vapi"],
        "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Hisar", "Karnal", "Bhiwani", "Fatehabad", "Jind", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
        "Himachal Pradesh": ["Shimla", "Dharamshala", "Mandi", "Solan", "Kullu", "Manali", "Bilaspur", "Chamba", "Hamirpur", "Palampur", "Una"],
        "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Hazaribagh", "Deoghar", "Chaibasa", "Giridih", "Gumla", "Lohardaga", "Ramgarh"],
        "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi", "Kalaburagi", "Shivamogga", "Ballari", "Bidar", "Chitradurga", "Davanagere", "Hassan", "Raichur", "Tumakuru", "Udupi"],
        "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Kannur", "Alappuzha", "Kalpetta", "Kasaragod", "Kottayam", "Palakkad", "Pathanamthitta"],
        "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Rewa", "Betul", "Chhindwara", "Dewas", "Katni", "Mandsaur", "Morena", "Satna"],
        "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Chhatrapati Sambhajinagar", "Kolhapur", "Solapur", "Ahilyanagar", "Akola", "Amravati", "Latur", "Nanded", "Panvel", "Sangli", "Satara", "Wardha"],
        "Manipur": ["Imphal", "Thoubal", "Churachandpur", "Bishnupur", "Ukhrul", "Kakching", "Kangpokpi", "Moreh", "Senapati", "Tamenglong"],
        "Meghalaya": ["Shillong", "Tura", "Jowai", "Nongpoh", "Baghmara", "Ampati", "Mairang", "Nongstoin", "Williamnagar"],
        "Mizoram": ["Aizawl", "Lunglei", "Champhai", "Kolasib", "Serchhip", "Hnahthial", "Lawngtlai", "Mamit", "Saitual", "Siaha"],
        "Nagaland": ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha", "Chumoukedima", "Kiphire", "Longleng", "Peren", "Phek", "Zunheboto"],
        "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Sambalpur", "Puri", "Berhampur", "Angul", "Balasore", "Baripada", "Bhadrak", "Jeypore", "Jharsuguda", "Rayagada"],
        "Punjab": ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Bathinda", "Mohali", "Abohar", "Barnala", "Firozpur", "Hoshiarpur", "Moga", "Pathankot", "Sangrur"],
        "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner", "Jaisalmer", "Alwar", "Bharatpur", "Bhilwara", "Chittorgarh", "Sikar", "Sri Ganganagar", "Tonk"],
        "Sikkim": ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Pakyong", "Jorethang", "Rangpo", "Rhenock", "Singtam", "Soreng"],
        "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode", "Dindigul", "Hosur", "Kanchipuram", "Karur", "Thanjavur", "Tiruppur", "Vellore"],
        "Telangana": ["Hyderabad", "Warangal", "Karimnagar", "Nizamabad", "Khammam", "Nalgonda", "Adilabad", "Bhadradri Kothagudem", "Jagtial", "Mahabubnagar", "Medak", "Siddipet", "Suryapet"],
        "Tripura": ["Agartala", "Udaipur", "Dharmanagar", "Kailashahar", "Belonia", "Ambassa", "Amarpur", "Bishalgarh", "Kamalpur", "Sabroom"],
        "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj", "Noida", "Ghaziabad", "Meerut", "Gorakhpur", "Jhansi", "Aligarh", "Ayodhya", "Bareilly", "Etawah", "Firozabad", "Mathura", "Moradabad", "Saharanpur"],
        "Uttarakhand": ["Dehradun", "Haridwar", "Rishikesh", "Haldwani", "Roorkee", "Nainital", "Almora", "Bageshwar", "Chamoli", "Champawat", "Pauri", "Pithoragarh", "Rudrapur", "Uttarkashi"],
        "West Bengal": ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol", "Darjeeling", "Bankura", "Bardhaman", "Cooch Behar", "Haldia", "Jalpaiguri", "Kharagpur", "Krishnanagar", "Malda"],
        "Andaman and Nicobar Islands": ["Sri Vijaya Puram (Port Blair)", "Diglipur", "Car Nicobar", "Hut Bay", "Mayabunder", "Rangat"],
        "Chandigarh": ["Chandigarh"],
        "Dadra and Nagar Haveli and Daman and Diu": ["Silvassa", "Daman", "Diu", "Amli", "Dadra", "Naroli"],
        "Delhi": ["New Delhi", "Delhi", "Narela", "Najafgarh"],
        "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur", "Doda", "Kathua", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Sopore"],
        "Ladakh": ["Leh", "Kargil", "Diskit", "Drass", "Khaltsi", "Nyoma"],
        "Lakshadweep": ["Kavaratti", "Agatti", "Minicoy", "Andrott", "Amini", "Kadmat", "Kalpeni", "Kiltan"],
        "Puducherry": ["Puducherry", "Karaikal", "Mahe", "Yanam", "Ozhukarai", "Villianur"]
    };
    const programsByCourse = {
        undergraduate: [
            "B.Tech Civil Engineering",
            "B.Tech Mechanical Engineering",
            "B.Tech Electrical Engineering",
            "B.Tech Electronics Engineering",
            "B. Architecture",
            "B.Tech Computer Science & Engineering",
            "B.Tech Chemical Engineering",
            "B.Tech Information Technology",
            "B.Tech Electronics & Telecommunication Engineering",
            "B.Tech Information Technology(Artificial Intelligence and Robotics)",
            "B.Tech Mathematics and Computing",
            "B.Tech Internet of Things(IoT)",
            "B.Tech Artificial Intelligence(AI) and Data Science",
            "B.Tech Artificial Intelligence and Machine Learning",
            "B.Tech Computer Science and Design",
            "B.Tech Computer Science and Business Systems",
            "B.Tech Artificial Intelligence(AI)",
            "B.Tech Electrical and Computer Engineering",
            "B.Tech Computer Science and Technology"
        ],
        "higher-degree": [
            "M.E. Construction Technology & Management",
            "Masters in Computer Applications(M.C.A.)",
            "M.Tech Internet of Things",
            "M.Tech Information security",
            "M.Tech Artificial Intelligence",
            "M.Tech embedded System and VLSI",
            "M.Tech Computer Science & Engineering",
            "M.Tech Information Technology",
            "M.Tech Structural Engineering",
            "Master of Business Administration(M.B.A.)",
            "Master of Urban Planning(MUP)"
        ]
    };
    const fieldGroups = [
        {
            title: "Degree",
            names: ["course_level", "program"]
        },
        {
            title: "Personal Details",
            names: ["full_name", "student_mobile", "student_email", "date_of_birth", "gender", "blood_group", "category", "religion", "father_name", "father_occupation", "father_mobile", "father_email", "mother_name", "mother_occupation", "mother_mobile", "mother_email"]
        },
        {
            title: "Address Details",
            names: ["address", "state", "city", "other_city", "pincode"]
        },
        {
            title: "Academic Details",
            names: ["class_10_marks", "class_10_total_marks", "class_10_percentage", "class_10_roll_number", "class_10_passing_year", "class_10_school_name", "class_10_school_location", "class_10_school_state", "class_10_school_city", "class_10_other_school_city", "class_10_school_pincode", "class_12_marks", "class_12_total_marks", "class_12_percentage", "class_12_roll_number", "class_12_passing_year", "class_12_school_name", "class_12_school_location", "class_12_school_state", "class_12_school_city", "class_12_other_school_city", "class_12_school_pincode", "entrance_exam_name", "entrance_application_number", "entrance_score_type", "entrance_marks_percentile"]
        }
    ];
    const pendingFileWrites = new Map();

    function readData() {
        try {
            return JSON.parse(sessionStorage.getItem(DATA_KEY)) || { fields: {} };
        } catch {
            return { fields: {} };
        }
    }

    function writeData(data) {
        sessionStorage.setItem(DATA_KEY, JSON.stringify(data));
    }

    function getPageFields(form, step) {
        return [...form.querySelectorAll(`.step-${step} [name]`)]
            .filter(control => control.type !== "file" && control.name !== "form-name");
    }

    function fieldLabel(control) {
        const label = control.labels?.[0];
        return label ? label.textContent.trim() : control.name;
    }

    function savePageFields(form, step) {
        const data = readData();
        data.fields ||= {};
        getPageFields(form, step).forEach(control => {
            const display = control instanceof HTMLSelectElement
                ? control.selectedOptions[0]?.textContent.trim() || control.value
                : control.value;
            data.fields[control.name] = {
                label: fieldLabel(control),
                value: control.value,
                display
            };
        });
        writeData(data);
    }

    function restorePageFields(form, step) {
        const data = readData();
        const controls = getPageFields(form, step);
        controls.forEach(control => {
            const savedField = data.fields?.[control.name];
            if (!savedField) return;
            if (control.id === "state" && control.value !== savedField.value) {
                control.value = savedField.value;
                control.dispatchEvent(new Event("change", { bubbles: true }));
                return;
            }
            control.value = savedField.value;
            if (control instanceof HTMLSelectElement) {
                control.dispatchEvent(new Event("change", { bubbles: true }));
            }
        });
        const citySelect = form.querySelector("#city");
        if (citySelect) citySelect.dispatchEvent(new Event("change", { bubbles: true }));
        controls.forEach(control => {
            if (control.value !== "") {
                control.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
    }

    function openDatabase() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DATABASE_NAME, 1);
            request.onupgradeneeded = () => {
                request.result.createObjectStore(FILE_STORE, { keyPath: "name" });
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function saveUpload(name, file) {
        const database = await openDatabase();
        return new Promise((resolve, reject) => {
            const transaction = database.transaction(FILE_STORE, "readwrite");
            transaction.objectStore(FILE_STORE).put({
                name,
                filename: file.name,
                type: file.type,
                content: file
            });
            transaction.oncomplete = () => {
                database.close();
                resolve();
            };
            transaction.onerror = () => {
                database.close();
                reject(transaction.error);
            };
        });
    }

    async function getUploads() {
        const database = await openDatabase();
        return new Promise((resolve, reject) => {
            const transaction = database.transaction(FILE_STORE, "readonly");
            const request = transaction.objectStore(FILE_STORE).getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
            transaction.oncomplete = () => database.close();
        });
    }

    async function clearUploads(names = uploadNames) {
        const database = await openDatabase();
        return new Promise((resolve, reject) => {
            const transaction = database.transaction(FILE_STORE, "readwrite");
            const store = transaction.objectStore(FILE_STORE);
            names.forEach(name => store.delete(name));
            transaction.oncomplete = () => {
                database.close();
                resolve();
            };
            transaction.onerror = () => {
                database.close();
                reject(transaction.error);
            };
        });
    }

    function fitHeader() {
        const header = document.querySelector(".site-header");
        const textContainer = header?.querySelector(".center-text");
        if (!header || !textContainer) return;

        header.style.setProperty("--header-scale", "1");
        const widestLine = Math.max(...[...textContainer.children].map(line => line.scrollWidth));
        const borderWidth = parseFloat(getComputedStyle(header).borderLeftWidth) * 2;
        const baseContentWidth = 120 * 2 + 16 * 2 + widestLine;
        const scale = Math.min(1, (header.clientWidth - borderWidth) / (baseContentWidth + 30 * 2));
        header.style.setProperty("--header-scale", scale);
    }

    function showError(form, message) {
        const error = form.querySelector(".form-error");
        if (!error) return;
        error.textContent = message;
        error.hidden = false;
    }

    function showSavedUpload(input) {
        const status = input.parentElement.querySelector(".upload-selection-status");
        if (!status) return;
        status.textContent = "Image selected";
        status.hidden = false;
    }

    async function restoreUploads(form) {
        const savedUploads = await getUploads();
        form.querySelectorAll('input[type="file"]').forEach(input => {
            const savedUpload = savedUploads.find(upload => upload.name === input.name);
            input.required = !savedUpload;
            input.setCustomValidity("");
            const status = input.parentElement.querySelector(".upload-selection-status");
            if (status) status.hidden = true;
            if (savedUpload) showSavedUpload(input);
        });
    }

    function setupDegreeOptions(form) {
        const courseSelect = form.querySelector("#course-level");
        const programSelect = form.querySelector("#program");
        if (!courseSelect || !programSelect) return;

        const updatePrograms = () => {
            const programs = programsByCourse[courseSelect.value] || [];
            programSelect.replaceChildren(new Option(
                programs.length ? "Select program" : "Select a course type first",
                ""
            ));
            programs.forEach(program => programSelect.add(new Option(program, program)));
            programSelect.disabled = programs.length === 0;
        };

        courseSelect.addEventListener("change", updatePrograms);
        return updatePrograms;
    }

    function applyRequestedDegree(form, step) {
        if (step !== "degree") return;

        const requestedPrograms = {
            cst: "B.Tech Computer Science and Technology",
            csbs: "B.Tech Computer Science and Business Systems"
        };
        const branch = new URLSearchParams(window.location.search).get("branch");
        const requestedProgram = requestedPrograms[branch];
        if (!requestedProgram) return;

        const courseSelect = form.querySelector("#course-level");
        const programSelect = form.querySelector("#program");
        courseSelect.value = "undergraduate";
        courseSelect.dispatchEvent(new Event("change", { bubbles: true }));
        programSelect.value = requestedProgram;
        savePageFields(form, step);
    }

    function setupPageForm() {
        const form = document.querySelector("form[data-step]");
        if (!form) return;

        const step = form.dataset.step;
        const updatePrograms = step === "degree" ? setupDegreeOptions(form) : null;
        const updateEntranceScore = step === "academic" ? setupEntranceScoreType(form) : null;
        const dependentCities = setupDependentCities(form);
        restorePageFields(form, step);
        applyRequestedDegree(form, step);
        if (setupPhoneInputs(form)) savePageFields(form, step);
        const uploadRestore = step === "uploads"
            ? restoreUploads(form).catch(() => showError(form, "Saved images could not be loaded. Please select them again."))
            : Promise.resolve();
        form.addEventListener("input", () => savePageFields(form, step));
        form.addEventListener("change", () => savePageFields(form, step));
        setupPinCodeLookups(form);

        form.addEventListener("reset", event => {
            if (step === "personal" && form.querySelector(".step-academic[disabled]")) {
                event.preventDefault();
                getPageFields(form, step).forEach(control => {
                    if (control instanceof HTMLSelectElement) {
                        control.selectedIndex = 0;
                    } else {
                        control.value = control.defaultValue;
                    }
                });
            }

            const data = readData();
            getPageFields(form, step).forEach(control => delete data.fields[control.name]);
            writeData(data);
            if (step === "degree") setTimeout(() => updatePrograms?.(), 0);
            if (step === "academic") setTimeout(() => updateEntranceScore?.(), 0);
            dependentCities.forEach(({ city, otherField, otherInput }) => {
                city.replaceChildren(new Option("Select a state first", ""));
                city.disabled = true;
                otherField.hidden = true;
                otherInput.required = false;
                otherInput.value = "";
            });
            if (step === "uploads") {
                form.querySelectorAll('input[type="file"]').forEach(input => {
                    input.required = true;
                    input.setCustomValidity("");
                    const status = input.parentElement.querySelector(".upload-selection-status");
                    if (status) status.hidden = true;
                });
                clearUploads().catch(() => {});
            }
        });

        form.querySelectorAll("[data-next]").forEach(button => {
            button.addEventListener("click", async () => {
                await uploadRestore;
                await Promise.all(pendingFileWrites.values());
                if (!form.reportValidity()) return;
                savePageFields(form, step);
                window.location.href = button.dataset.next;
            });
        });

        form.querySelectorAll("[data-back]").forEach(button => {
            button.addEventListener("click", () => {
                savePageFields(form, step);
                window.location.href = button.dataset.back;
            });
        });

        form.querySelectorAll('input[type="file"]').forEach(input => {
            input.addEventListener("change", () => {
                const file = input.files[0];
                if (!file) {
                    input.required = true;
                    const status = input.parentElement.querySelector(".upload-selection-status");
                    if (status) status.hidden = true;
                    pendingFileWrites.set(input.name, clearUploads([input.name]));
                    return;
                }
                if (!file.type.startsWith("image/")) {
                    input.value = "";
                    input.setCustomValidity("Please choose an image file.");
                    input.required = true;
                    pendingFileWrites.set(input.name, clearUploads([input.name]).then(() => {
                        const status = input.parentElement.querySelector(".upload-selection-status");
                        if (status) status.hidden = true;
                        showError(form, "Only image files are accepted for uploads.");
                    }));
                    input.reportValidity();
                    return;
                }
                if (file.size > MAX_IMAGE_BYTES) {
                    input.value = "";
                    input.required = true;
                    input.setCustomValidity("Each image must be 1 MB or smaller.");
                    pendingFileWrites.set(input.name, clearUploads([input.name]).then(() => {
                        const status = input.parentElement.querySelector(".upload-selection-status");
                        if (status) status.hidden = true;
                        showError(form, `${fieldLabel(input)} must be 1 MB or smaller. Please choose a smaller image.`);
                    }));
                    input.reportValidity();
                    return;
                }
                input.setCustomValidity("");
                form.querySelector(".form-error").hidden = true;
                const savePromise = saveUpload(input.name, file)
                    .then(() => {
                        input.required = false;
                        showSavedUpload(input);
                    })
                    .catch(() => showError(form, "This image could not be saved. Please choose it again."));
                pendingFileWrites.set(input.name, savePromise);
            });
        });

        setupPercentages(form);
        setupValidationMessages(form);
    }

    function setupDependentCities(form) {
        const cityConfigurations = [
            ["#state", "#city", "#other-city-field", "#other-city"],
            ["#class-10-school-state", "#class-10-school-city", "#class-10-other-school-city-field", "#class-10-other-school-city"],
            ["#class-12-school-state", "#class-12-school-city", "#class-12-other-school-city-field", "#class-12-other-school-city"]
        ].map(([stateSelector, citySelector, otherFieldSelector, otherInputSelector]) => ({
            state: form.querySelector(stateSelector),
            city: form.querySelector(citySelector),
            otherField: form.querySelector(otherFieldSelector),
            otherInput: form.querySelector(otherInputSelector)
        })).filter(configuration => configuration.state && configuration.city && configuration.otherField && configuration.otherInput);

        cityConfigurations.forEach(({ state, city, otherField, otherInput }) => {
            if (state.id !== "state") {
                const placeholder = state.options[0];
                state.replaceChildren(placeholder, ...Object.keys(citiesByState)
                    .sort((first, second) => first.localeCompare(second))
                    .map(name => new Option(name, name)));
            } else {
                [...state.options].slice(1)
                    .sort((first, second) => first.text.localeCompare(second.text))
                    .forEach(option => state.add(option));
            }

            const updateCities = () => {
                city.replaceChildren(new Option(state.value ? "Select city" : "Select a state first", ""));
                const cities = [...(citiesByState[state.value] || [])]
                const savedFields = readData().fields || {};
                const savedCity = savedFields[city.name]?.value;
                if (savedFields[state.name]?.value === state.value
                    && savedCity
                    && savedCity !== "other"
                    && !cities.some(name => name.toLowerCase() === savedCity.toLowerCase())) {
                    cities.push(savedCity);
                }
                cities.sort((first, second) => first.localeCompare(second));
                cities.forEach(name => city.add(new Option(name, name)));
                if (state.value) city.add(new Option("Other city (enter manually)", "other"));
                city.disabled = !state.value;
                otherField.hidden = true;
                otherInput.required = false;
                otherInput.value = "";
            };

            state.addEventListener("change", updateCities);
            city.addEventListener("change", () => {
                const isOtherCity = city.value === "other";
                otherField.hidden = !isOtherCity;
                otherInput.required = isOtherCity;
            });
            updateCities();
        });

        return cityConfigurations;
    }

    function setupPinCodeLookups(form) {
        const configurations = [
            ["#pincode", "#state", "#city", "#pincode-lookup-status"],
            ["#class-10-school-pincode", "#class-10-school-state", "#class-10-school-city", "#class-10-school-pincode-status"],
            ["#class-12-school-pincode", "#class-12-school-state", "#class-12-school-city", "#class-12-school-pincode-status"]
        ].map(([pinSelector, stateSelector, citySelector, statusSelector]) => ({
            pin: form.querySelector(pinSelector),
            state: form.querySelector(stateSelector),
            city: form.querySelector(citySelector),
            status: form.querySelector(statusSelector),
            hint: form.querySelector(pinSelector)?.parentElement.querySelector(".pin-lookup-hint")
        })).filter(configuration => configuration.pin && configuration.state && configuration.city && configuration.status);

        const stateAliases = {
            "orissa": "odisha",
            "uttaranchal": "uttarakhand",
            "pondicherry": "puducherry",
            "dadra and nagar haveli": "dadra and nagar haveli and daman and diu",
            "daman and diu": "dadra and nagar haveli and daman and diu"
        };
        const normalize = value => String(value || "").trim().toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ");

        configurations.forEach(({ pin, state, city, status, hint }) => {
            let timer;
            let requestId = 0;
            let previousPin = pin.value.trim();
            let successfulPin = "";

            const updateHint = () => {
                if (hint) hint.hidden = Boolean(state.value);
            };

            state.addEventListener("change", updateHint);
            updateHint();

            const lookupLocation = () => {
                const pinValue = pin.value.trim();
                const currentRequestId = ++requestId;
                clearTimeout(timer);

                if (pinValue !== previousPin) {
                    previousPin = pinValue;
                    successfulPin = "";
                    if (state.value) {
                        state.value = "";
                        state.dispatchEvent(new Event("change", { bubbles: true }));
                    }
                }

                if (!/^\d{6}$/.test(pinValue)) {
                    status.textContent = pinValue ? "Enter a 6-digit PIN code to look up the location." : "";
                    status.hidden = !pinValue;
                    return;
                }

                if (pinValue === successfulPin) return;

                status.textContent = "Looking up PIN code...";
                status.hidden = false;
                timer = setTimeout(async () => {
                    try {
                        const response = await fetch(`https://api.postalpincode.in/pincode/${pinValue}`);
                        if (!response.ok) throw new Error("PIN lookup request failed");
                        const results = await response.json();
                        const result = results.find(item => item.Status === "Success" && item.PostOffice?.length);
                        const offices = result?.PostOffice || [];
                        const office = offices.find(item => item.BranchType === "Head Post Office")
                            || offices.find(item => item.DeliveryStatus === "Delivery")
                            || offices[0];

                        if (currentRequestId !== requestId) return;
                        if (!office?.State || !office?.District) throw new Error("PIN code was not found");

                        const normalizedState = normalize(office.State);
                        const stateName = stateAliases[normalizedState] || normalizedState;
                        const stateOption = [...state.options].find(option =>
                            normalize(option.value || option.textContent) === stateName
                        );
                        if (!stateOption) throw new Error("State was not found in the form");

                        state.value = stateOption.value || stateOption.textContent.trim();
                        state.dispatchEvent(new Event("change", { bubbles: true }));

                        const district = office.District.trim();
                        let cityOption = [...city.options].find(option => normalize(option.value) === normalize(district));
                        if (!cityOption) {
                            const placeholder = city.options[0];
                            const otherOption = [...city.options].find(option => option.value === "other");
                            const cityOptions = [...city.options].filter(option => option.value && option.value !== "other");
                            cityOptions.push(new Option(district, district));
                            cityOptions.sort((first, second) => first.text.localeCompare(second.text));
                            city.replaceChildren(placeholder, ...cityOptions, ...(otherOption ? [otherOption] : []));
                            cityOption = [...city.options].find(option => normalize(option.value) === normalize(district));
                        }

                        city.value = cityOption.value;
                        city.dispatchEvent(new Event("change", { bubbles: true }));
                        successfulPin = pinValue;
                        status.textContent = `Found ${district}, ${stateOption.textContent.trim()}. Please verify the location.`;
                        status.hidden = false;
                    } catch {
                        if (currentRequestId !== requestId) return;
                        status.textContent = "PIN lookup unavailable or not found. Choose State and City manually.";
                        status.hidden = false;
                    }
                }, 300);
            };

            pin.addEventListener("input", lookupLocation);
            pin.addEventListener("change", lookupLocation);
        });
    }

    function setupPhoneInputs(form) {
        let initialValueChanged = false;
        form.querySelectorAll('input[type="tel"]').forEach(input => {
            input.addEventListener("beforeinput", event => {
                if (event.data && /[^0-9]/.test(event.data)) event.preventDefault();
            });
            input.addEventListener("paste", event => {
                const pastedText = event.clipboardData?.getData("text") || "";
                if (/[^0-9]/.test(pastedText)) event.preventDefault();
            });

            const keepDigitsOnly = () => {
                const digits = input.value.replace(/[^0-9]/g, "").slice(0, 10);
                if (input.value !== digits) {
                    input.value = digits;
                    initialValueChanged = true;
                }
            };
            input.addEventListener("input", keepDigitsOnly);
            input.addEventListener("change", keepDigitsOnly);
            keepDigitsOnly();
        });
        return initialValueChanged;
    }

    function setupValidationMessages(form) {
        const messages = {
            "full-name": "Enter a name using letters A-Z and spaces only.",
            "father-name": "Enter a name using letters A-Z and spaces only.",
            "mother-name": "Enter a name using letters A-Z and spaces only.",
            "father-occupation": "Enter an occupation using letters A-Z and spaces only.",
            "mother-occupation": "Enter an occupation using letters A-Z and spaces only.",
            "student-mobile": "Enter a valid 10-digit phone number using digits 0-9.",
            "father-mobile": "Enter a valid 10-digit phone number using digits 0-9.",
            "mother-mobile": "Enter a valid 10-digit phone number using digits 0-9.",
            "date-of-birth": "Enter a valid date of birth on or before 31 December 2015.",
            "class-10-year": "Enter a passing year from 2000 onward.",
            "class-12-year": "Enter a passing year from 2000 onward.",
            "entrance-marks-percentile": "Percentile must be between 0 and 100."
        };

        Object.entries(messages).forEach(([id, message]) => {
            const input = form.querySelector(`#${id}`);
            if (!input) return;

            const updateMessage = () => {
                input.setCustomValidity(input.validity.patternMismatch
                    || input.validity.rangeOverflow
                    || input.validity.rangeUnderflow
                    ? message
                    : "");
            };
            input.addEventListener("input", updateMessage);
            input.addEventListener("change", updateMessage);
            input.addEventListener("invalid", updateMessage);
            updateMessage();
        });
    }

    function setupProgress() {
        const progressSteps = document.querySelector(".progress-steps");
        if (!progressSteps) return;

        const steps = [...progressSteps.querySelectorAll(".progress-step")];
        const currentIndex = steps.findIndex(step => step.classList.contains("is-current"));
        if (currentIndex < 0) return;

        steps.slice(0, currentIndex).forEach(step => step.classList.add("is-complete"));
        const completedWidth = currentIndex / (steps.length - 1) * 80;
        progressSteps.style.setProperty("--completed-width", `${completedWidth}%`);
    }

    function setupEntranceScoreType(form) {
        const typeSelect = form.querySelector("#entrance-score-type");
        const scoreInput = form.querySelector("#entrance-marks-percentile");
        if (!typeSelect || !scoreInput) return;

        const updateScoreInput = () => {
            scoreInput.disabled = !typeSelect.value;
            scoreInput.max = typeSelect.value === "Percentile" ? "100" : "";
            scoreInput.title = typeSelect.value === "Percentile"
                ? "Enter a percentile from 0 to 100."
                : "Enter the exam marks.";
            scoreInput.placeholder = typeSelect.value
                ? `Enter ${typeSelect.value.toLowerCase()}`
                : "Select score type first";
            scoreInput.setCustomValidity("");
            scoreInput.value = "";
        };

        typeSelect.addEventListener("change", updateScoreInput);
        updateScoreInput();
        return updateScoreInput;
    }

    function setupPercentages(form) {
        [10, 12].forEach(classNumber => {
            const marks = form.querySelector(`#class-${classNumber}-marks`);
            const total = form.querySelector(`#class-${classNumber}-total-marks`);
            const result = form.querySelector(`#class-${classNumber}-percentage`);
            if (!marks || !total || !result) return;

            const updatePercentage = () => {
                const hasBothValues = marks.value !== "" && total.value !== "";
                const exceedsTotal = hasBothValues && Number(marks.value) > Number(total.value);
                marks.setCustomValidity(exceedsTotal ? "Marks obtained cannot exceed total marks." : "");
                result.value = hasBothValues && Number(total.value) > 0 && !exceedsTotal
                    ? ((Number(marks.value) / Number(total.value)) * 100).toFixed(2)
                    : "";
            };
            marks.addEventListener("input", updatePercentage);
            total.addEventListener("input", updatePercentage);
            updatePercentage();
        });
    }

    function appendReviewGroup(container, group, data) {
        const section = document.createElement("section");
        section.className = "review-group";
        const heading = document.createElement("h2");
        heading.textContent = group.title;
        section.append(heading);

        const list = document.createElement("dl");
        list.className = "review-list";
        group.names.forEach(name => {
            const savedField = data.fields?.[name];
            if (!savedField || savedField.value === "" || name === "other_city" || name.endsWith("_other_school_city")) return;
            const item = document.createElement("div");
            item.className = "review-item";
            const term = document.createElement("dt");
            const description = document.createElement("dd");
            term.textContent = savedField.label;
            const manualCityField = {
                city: "other_city",
                class_10_school_city: "class_10_other_school_city",
                class_12_school_city: "class_12_other_school_city"
            }[name];
            description.textContent = manualCityField && savedField.value === "other"
                ? (data.fields[manualCityField]?.value || "Other city")
                : (savedField.display || savedField.value);
            item.append(term, description);
            list.append(item);
        });
        section.append(list);
        container.append(section);
    }

    async function renderReview() {
        const details = document.querySelector("#review-details");
        if (!details) return;
        const data = readData();
        fieldGroups.forEach(group => appendReviewGroup(details, group, data));

        const uploadContainer = document.querySelector("#review-uploads");
        try {
            const uploads = await getUploads();
            uploads.sort((first, second) => uploadNames.indexOf(first.name) - uploadNames.indexOf(second.name));
            uploads.forEach(upload => {
                const figure = document.createElement("figure");
                figure.className = "upload-preview";
                const caption = document.createElement("figcaption");
                caption.textContent = uploadLabels[upload.name];
                const image = document.createElement("img");
                image.src = URL.createObjectURL(upload.content);
                image.alt = uploadLabels[upload.name];
                figure.append(caption, image);
                uploadContainer.append(figure);
            });
        } catch {
            const message = document.createElement("p");
            message.textContent = "Saved images could not be loaded. Go back to Uploads and select them again.";
            uploadContainer.append(message);
        }

        const finalForm = document.querySelector("#final-submit-form");
        finalForm?.querySelectorAll("input[type=hidden][data-field]").forEach(input => {
            input.value = data.fields?.[input.name]?.value || "";
        });
    }

    function setupReview(reviewReady) {
        const resetButton = document.querySelector("[data-reset-all]");
        resetButton?.addEventListener("click", async () => {
            sessionStorage.removeItem(DATA_KEY);
            await clearUploads();
            window.location.href = "index1.html";
        });

        const backButton = document.querySelector("[data-back]");
        backButton?.addEventListener("click", () => {
            window.location.href = backButton.dataset.back;
        });

        const form = document.querySelector("#final-submit-form");
        form?.addEventListener("submit", async event => {
            event.preventDefault();
            const submitButton = form.querySelector('[type="submit"]');
            submitButton.disabled = true;
            try {
                await reviewReady;
                const uploads = await getUploads();
                const formData = new FormData(form);
                uploadNames.forEach(name => formData.delete(name));
                uploads.forEach(upload => {
                    formData.append(upload.name, new File([upload.content], upload.filename, { type: upload.type }));
                });

                if (window.location.protocol !== "file:") {
                    const response = await fetch("/", { method: "POST", body: formData });
                    if (!response.ok) {
                        throw new Error(`Netlify returned HTTP ${response.status}. Confirm form detection is enabled and redeploy the site.`);
                    }
                }
                sessionStorage.removeItem(DATA_KEY);
                await clearUploads();
                window.location.href = "index6.html";
            } catch (error) {
                submitButton.disabled = false;
                const message = error instanceof Error && error.message.startsWith("Netlify returned HTTP")
                    ? error.message
                    : "The application could not be submitted. Check the uploads and Netlify connection, then try again.";
                showError(form, message);
            }
        });
    }

    fitHeader();
    window.addEventListener("resize", fitHeader);
    setupProgress();
    if (document.querySelector(".site-header")) {
        new ResizeObserver(fitHeader).observe(document.querySelector(".site-header"));
    }
    setupPageForm();
    const reviewReady = renderReview();
    setupReview(reviewReady);

    const admissionFormBox = document.querySelector(".admission-form");
    if (admissionFormBox && document.querySelector(".site-header")) {
        const fitAdmissionForm = () => {
            const scale = Math.max(0.8, Math.min(1, admissionFormBox.clientWidth / 900));
            admissionFormBox.style.setProperty("--form-scale", scale);
        };
        new ResizeObserver(fitAdmissionForm).observe(admissionFormBox);
        fitAdmissionForm();
    }
})();
