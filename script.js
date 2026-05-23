// MAINTENANCE TYPES INFO
const maintenanceInfo = {
    preventive: {
        title: "Preventive Maintenance",
        info: `
            <p><strong>Definition:</strong> Regular servicing performed before machine failure occurs.</p>
            <p><strong>Frequency:</strong> Daily, Weekly, Monthly, or Quarterly schedules.</p>
            <p><strong>Benefits:</strong> Reduces downtime, extends machine life, saves costs.</p>
            <p><strong>Activities:</strong> Lubrication, Inspection, Cleaning, Alignment.</p>
            <p><strong>Cost:</strong> Lower preventive costs vs. emergency repairs.</p>
        `
    },
    predictive: {
        title: "Predictive Maintenance",
        info: `
            <p><strong>Definition:</strong> Monitor equipment condition to predict when maintenance is needed.</p>
            <p><strong>Methods:</strong> Vibration analysis, Temperature monitoring, Oil analysis.</p>
            <p><strong>Benefits:</strong> Reduces unexpected failures, optimizes maintenance schedule.</p>
            <p><strong>Technology:</strong> Uses sensors, IoT devices, and data analytics.</p>
            <p><strong>Cost:</strong> Higher upfront investment, but lower operational costs.</p>
        `
    },
    corrective: {
        title: "Corrective Maintenance",
        info: `
            <p><strong>Definition:</strong> Repairs performed after fault detection.</p>
            <p><strong>When Used:</strong> When minor issues are detected before complete failure.</p>
            <p><strong>Benefits:</strong> Fixes problems promptly, prevents major damage.</p>
            <p><strong>Activities:</strong> Replacing worn parts, Repairing damaged components.</p>
            <p><strong>Time:</strong> Can be scheduled or performed immediately.</p>
        `
    },
    breakdown: {
        title: "Breakdown Maintenance",
        info: `
            <p><strong>Definition:</strong> Maintenance performed after complete machine failure.</p>
            <p><strong>Trigger:</strong> Machine has completely stopped working.</p>
            <p><strong>Disadvantages:</strong> High repair costs, Production loss, Safety risks.</p>
            <p><strong>Activities:</strong> Complete overhaul, Major repairs, Full replacement.</p>
            <p><strong>Cost:</strong> Most expensive maintenance type.</p>
        `
    }
};

// MAINTENANCE ACTIVITIES INFO
const activitiesInfo = {
    lubrication: {
        title: "Lubrication",
        steps: `
            <h3>Basic Steps:</h3>
            <ol>
                <li>Stop the machine and ensure safety.</li>
                <li>Locate all lubrication points on the machine.</li>
                <li>Clean lubrication points to remove dirt and debris.</li>
                <li>Use appropriate lubricant (oil/grease) for the machine type.</li>
                <li>Apply lubricant to bearings, joints, and sliding surfaces.</li>
                <li>Wipe excess lubricant to prevent dirt accumulation.</li>
                <li>Record the lubrication activity and date.</li>
            </ol>
            <p><strong>Frequency:</strong> Daily, Weekly, or Monthly (depends on machine type)</p>
            <p><strong>Safety:</strong> Always wear gloves when handling lubricants.</p>
        `
    },
    inspection: {
        title: "Inspection",
        steps: `
            <h3>Basic Steps:</h3>
            <ol>
                <li>Perform visual inspection of all components.</li>
                <li>Check for abnormal sounds, vibrations, or temperature.</li>
                <li>Look for leaks, cracks, or wear on parts.</li>
                <li>Verify all bolts and connections are tight.</li>
                <li>Check alignment of rotating components.</li>
                <li>Test all safety devices and emergency stops.</li>
                <li>Document findings in maintenance log.</li>
            </ol>
            <p><strong>Tools Needed:</strong> Measuring tape, Thermometer, Sound meter</p>
            <p><strong>Frequency:</strong> Weekly or as recommended</p>
        `
    },
    cleaning: {
        title: "Cleaning",
        steps: `
            <h3>Basic Steps:</h3>
            <ol>
                <li>Stop the machine and ensure safety switches are ON.</li>
                <li>Remove loose dirt and debris manually.</li>
                <li>Use compressed air to clean hard-to-reach areas.</li>
                <li>Wipe down surfaces with clean cloths.</li>
                <li>Clean cooling fins and ventilation areas.</li>
                <li>Remove any accumulated oil or grease buildup.</li>
                <li>Dry all parts thoroughly before restart.</li>
            </ol>
            <p><strong>Safety Tip:</strong> Never use high-pressure water directly on electrical parts.</p>
            <p><strong>Frequency:</strong> Weekly or when dirt accumulation is visible</p>
        `
    },
    alignment: {
        title: "Alignment",
        steps: `
            <h3>Basic Steps:</h3>
            <ol>
                <li>Stop the machine completely and lock it out.</li>
                <li>Use alignment tools (dial indicator, laser alignment).</li>
                <li>Check shaft alignment and coupling alignment.</li>
                <li>Measure radial and axial runout.</li>
                <li>Adjust mounting feet or coupling as needed.</li>
                <li>Verify alignment is within tolerance limits.</li>
                <li>Recheck after 24 hours of operation.</li>
            </ol>
            <p><strong>Tolerance:</strong> Typically ±0.05mm for most machines</p>
            <p><strong>Note:</strong> Improper alignment causes vibration and premature failure.</p>
        `
    },
    replacement: {
        title: "Replacement",
        steps: `
            <h3>Basic Steps:</h3>
            <ol>
                <li>Identify the worn or damaged component.</li>
                <li>Refer to equipment manual for correct replacement part.</li>
                <li>Stop machine and lock out/tag out.</li>
                <li>Remove the damaged component carefully.</li>
                <li>Clean the mounting area before installing new part.</li>
                <li>Install new component and secure properly.</li>
                <li>Perform functional test before resuming operations.</li>
            </ol>
            <p><strong>Important:</strong> Use only manufacturer-specified replacement parts.</p>
            <p><strong>Tools:</strong> Wrenches, Screwdrivers, Lifting equipment if needed.</p>
        `
    },
    safetycheck: {
        title: "Safety Check",
        steps: `
            <h3>Basic Steps:</h3>
            <ol>
                <li>Check all machine guards are in place and secure.</li>
                <li>Verify emergency stop button functions properly.</li>
                <li>Test all safety interlocks and limit switches.</li>
                <li>Check fire extinguisher availability and accessibility.</li>
                <li>Verify personal protective equipment (PPE) requirements.</li>
                <li>Check warning labels and signs are visible and readable.</li>
                <li>Document all safety checks in maintenance record.</li>
            </ol>
            <p><strong>Critical:</strong> Never operate machine with failed safety devices.</p>
            <p><strong>Frequency:</strong> Before each shift or daily</p>
        `
    }
};

// SHOW MAINTENANCE TYPE INFO
function showTypeInfo(type) {
    const modal = document.getElementById('infoModal');
    const title = document.getElementById('modalTitle');
    const info = document.getElementById('modalInfo');
    
    title.textContent = maintenanceInfo[type].title;
    info.innerHTML = maintenanceInfo[type].info;
    modal.style.display = 'block';
}

// SHOW ACTIVITY INFO
function showActivityInfo(activity) {
    const modal = document.getElementById('infoModal');
    const title = document.getElementById('modalTitle');
    const info = document.getElementById('modalInfo');
    
    title.textContent = activitiesInfo[activity].title;
    info.innerHTML = activitiesInfo[activity].steps;
    modal.style.display = 'block';
}

// CLOSE MODAL
function closeTypeInfo() {
    const modal = document.getElementById('infoModal');
    modal.style.display = 'none';
}

// CLOSE MODAL WHEN CLICKING OUTSIDE
window.onclick = function(event) {
    const modal = document.getElementById('infoModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

// SMOOTH SCROLLING EFFECT
document.querySelectorAll('nav ul li a').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const targetId = this.getAttribute('href');

        if(targetId !== "#"){

            const targetSection = document.querySelector(targetId);

            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: "smooth"
            });

        }

    });

});
// ======================================
// MACHINE SEARCH FUNCTION
// ======================================

function searchMachine(){

    const input =
    document.getElementById("searchInput")
    .value
    .trim()
    .toLowerCase();

    const resultBox =
    document.getElementById("resultBox");


    // MOTOR

    if(input === "motor"){

        resultBox.innerHTML = `

        <h3>Industrial Motor</h3>

        <p><strong>Lubrication:</strong>
        Every 30 Days</p>

        <p><strong>Inspection:</strong>
        Weekly</p>

        <p><strong>Bearing Check:</strong>
        Every 15 Days</p>

        <p><strong>Temperature Monitoring:</strong>
        Daily</p>

        <p><strong>Maintenance Type:</strong>
        Preventive Maintenance</p>

        `;

    }


    // PUMP

    else if(input === "pump"){

        resultBox.innerHTML = `

        <h3>Hydraulic Pump</h3>

        <p><strong>Seal Inspection:</strong>
        Monthly</p>

        <p><strong>Pressure Testing:</strong>
        Every 2 Months</p>

        <p><strong>Leakage Check:</strong>
        Weekly</p>

        <p><strong>Lubrication:</strong>
        Every 45 Days</p>

        <p><strong>Maintenance Type:</strong>
        Predictive Maintenance</p>

        `;

    }


    // BOILER

    else if(input === "boiler"){

        resultBox.innerHTML = `

        <h3>Industrial Boiler</h3>

        <p><strong>Tube Cleaning:</strong>
        Every 3 Months</p>

        <p><strong>Valve Inspection:</strong>
        Monthly</p>

        <p><strong>Pressure Monitoring:</strong>
        Weekly</p>

        <p><strong>Temperature Calibration:</strong>
        Every 2 Months</p>

        <p><strong>Maintenance Type:</strong>
        Preventive Maintenance</p>

        `;

    }


    // COMPRESSOR

    else if(input === "compressor"){

        resultBox.innerHTML = `

        <h3>Air Compressor</h3>

        <p><strong>Oil Change:</strong>
        Every 60 Days</p>

        <p><strong>Filter Replacement:</strong>
        Monthly</p>

        <p><strong>Pressure Check:</strong>
        Weekly</p>

        <p><strong>Cooling Inspection:</strong>
        Every 30 Days</p>

        <p><strong>Maintenance Type:</strong>
        Preventive Maintenance</p>

        `;

    }


    // NOT FOUND

    else{

        resultBox.innerHTML = `

        <h3>
        Machine Not Found
        </h3>

        <p>
        Search:
        motor, pump,
        boiler, compressor
        </p>

        `;

    }

}


// HERO TEXT ANIMATION
const heroTitle = document.querySelector(".hero-content h1");

window.addEventListener("load", () => {

    heroTitle.style.opacity = "0";
    heroTitle.style.transform = "translateY(50px)";

    setTimeout(() => {

        heroTitle.style.transition = "1.5s";
        heroTitle.style.opacity = "1";
        heroTitle.style.transform = "translateY(0px)";

    }, 300);

});


// CARD HOVER SOUND EFFECT (OPTIONAL)
const cards = document.querySelectorAll(
    ".card, .type-card, .equipment-card, .safety-box"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "0.4s";

    });

});


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".card, .type-card, .equipment-card, .safety-box"
);

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            element.style.opacity = "1";
            element.style.transform = "translateY(0px)";

        }

    });

}

// INITIAL STYLE
revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "1s";

});

window.addEventListener("scroll", revealOnScroll);


// CONTACT FORM ALERT
const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank You! Your feedback has been submitted successfully."
    );

    form.reset();

});


// NAVBAR BACKGROUND CHANGE ON SCROLL
window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.background = "rgba(0,0,0,0.9)";

    }
    else{

        nav.style.background = "rgba(0,0,0,0.7)";

    }

});


// TYPING EFFECT
const text = "Preventing failures before they happen...";
let index = 0;

function typeEffect(){

    const paragraph = document.querySelector(".hero-content p");

    if(index < text.length){

        paragraph.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 50);
    }

}

// CLEAR EXISTING TEXT
document.querySelector(".hero-content p").innerHTML = "";

typeEffect();


// FLOATING EFFECT FOR HERO BUTTON
const button = document.querySelector(".btn");

setInterval(() => {

    button.style.transform = "translateY(-5px)";

    setTimeout(() => {

        button.style.transform = "translateY(0px)";

    }, 500);

}, 1000);
// MACHINE DATABASE

// SEARCH FUNCTION

// ======================================
// GLOBAL SEARCH FUNCTION
// ======================================

function searchMachine(){

    const input =
    document.getElementById("searchInput")
    .value
    .trim()
    .toLowerCase();

    const resultBox =
    document.getElementById("resultBox");


    // ======================================
    // MOTOR
    // ======================================

    if(input === "motor"){

        resultBox.innerHTML = `

        <h3>Industrial Motor</h3>

        <p>
        <strong>Lubrication:</strong>
        Every 30 Days
        </p>

        <p>
        <strong>Inspection:</strong>
        Weekly
        </p>

        <p>
        <strong>Bearing Check:</strong>
        Every 15 Days
        </p>

        <p>
        <strong>Temperature Monitoring:</strong>
        Daily
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Preventive Maintenance
        </p>

        <hr>

        <h3>
        Safety Check
        </h3>

        <ul>

            <li>
            Ensure power supply is OFF before servicing
            </li>

            <li>
            Wear insulated gloves and safety shoes
            </li>

            <li>
            Check overheating before operation
            </li>

            <li>
            Inspect wiring connections regularly
            </li>

        </ul>

        `;

    }


    // ======================================
    // PUMP
    // ======================================

    else if(input === "pump"){

        resultBox.innerHTML = `

        <h3>Hydraulic Pump</h3>

        <p>
        <strong>Seal Inspection:</strong>
        Monthly
        </p>

        <p>
        <strong>Pressure Testing:</strong>
        Every 2 Months
        </p>

        <p>
        <strong>Leakage Check:</strong>
        Weekly
        </p>

        <p>
        <strong>Lubrication:</strong>
        Every 45 Days
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Predictive Maintenance
        </p>

        <hr>

        <h3>
        Safety Check
        </h3>

        <ul>

            <li>
            Release pressure before maintenance
            </li>

            <li>
            Wear eye protection during inspection
            </li>

            <li>
            Check for oil leakage carefully
            </li>

            <li>
            Keep work area dry and clean
            </li>

        </ul>

        `;

    }


    // ======================================
    // BOILER
    // ======================================

    else if(input === "boiler"){

        resultBox.innerHTML = `

        <h3>Industrial Boiler</h3>

        <p>
        <strong>Tube Cleaning:</strong>
        Every 3 Months
        </p>

        <p>
        <strong>Valve Inspection:</strong>
        Monthly
        </p>

        <p>
        <strong>Pressure Monitoring:</strong>
        Weekly
        </p>

        <p>
        <strong>Temperature Calibration:</strong>
        Every 2 Months
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Preventive Maintenance
        </p>

        <hr>

        <h3>
        Safety Check
        </h3>

        <ul>

            <li>
            Monitor steam pressure continuously
            </li>

            <li>
            Use heat resistant gloves
            </li>

            <li>
            Inspect safety valves regularly
            </li>

            <li>
            Avoid operating with low water level
            </li>

        </ul>

        `;

    }


    // ======================================
    // COMPRESSOR
    // ======================================

    else if(input === "compressor"){

        resultBox.innerHTML = `

        <h3>Air Compressor</h3>

        <p>
        <strong>Oil Change:</strong>
        Every 60 Days
        </p>

        <p>
        <strong>Filter Replacement:</strong>
        Monthly
        </p>

        <p>
        <strong>Pressure Check:</strong>
        Weekly
        </p>

        <p>
        <strong>Cooling Inspection:</strong>
        Every 30 Days
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Preventive Maintenance
        </p>

        <hr>

        <h3>
        Safety Check
        </h3>

        <ul>

            <li>
            Release stored air pressure before servicing
            </li>

            <li>
            Inspect hoses for leakage
            </li>

            <li>
            Wear hearing protection in high noise areas
            </li>

            <li>
            Check cooling fan operation regularly
            </li>

        </ul>

        `;

    }


    // ======================================
    // NOT FOUND
    // ======================================

    else{

        resultBox.innerHTML = `

        <h3>
        Machine Not Found
        </h3>

        <p>
        Search:
        motor, pump,
        boiler, compressor
        </p>

        `;

    }

}
// ======================================
// SEARCH BUTTON EVENT
// ======================================

document.getElementById("searchBtn")
.addEventListener("click", () => {

    const input =
    document.getElementById("searchInput")
    .value
    .trim()
    .toLowerCase();

    const resultBox =
    document.getElementById("resultBox");


    // MOTOR

    if(input === "motor"){

        resultBox.innerHTML = `

        <h3>Industrial Motor</h3>

        <p>
        <strong>Lubrication:</strong>
        Every 30 Days
        </p>

        <p>
        <strong>Inspection:</strong>
        Weekly
        </p>

        <p>
        <strong>Bearing Check:</strong>
        Every 15 Days
        </p>

        <p>
        <strong>Temperature Monitoring:</strong>
        Daily
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Preventive Maintenance
        </p>
        <p><strong>Safety Check :</strong>
         Turn off the electrical supply and use insulated tools during motor servicing. </p>

        `;

    }


    // PUMP

    else if(input === "pump"){

        resultBox.innerHTML = `

        <h3>Hydraulic Pump</h3>

        <p>
        <strong>Seal Inspection:</strong>
        Monthly
        </p>

        <p>
        <strong>Pressure Testing:</strong>
        Every 2 Months
        </p>

        <p>
        <strong>Leakage Check:</strong>
        Weekly
        </p>

        <p>
        <strong>Lubrication:</strong>
        Every 45 Days
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Predictive Maintenance
        </p>
        <p><strong>Safety Check :</strong>
        Disconnect the power supply and release pressure before servicing the pump
        </p>

        `;

    }


    // BOILER

    else if(input === "boiler"){

        resultBox.innerHTML = `

        <h3>Industrial Boiler</h3>

        <p>
        <strong>Tube Cleaning:</strong>
        Every 3 Months
        </p>

        <p>
        <strong>Valve Inspection:</strong>
        Monthly
        </p>

        <p>
        <strong>Pressure Monitoring:</strong>
        Weekly
        </p>

        <p>
        <strong>Temperature Calibration:</strong>
        Every 2 Months
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Preventive Maintenance
        </p>
         <p><strong>Safety Check :</strong>
          Ensure the boiler is cooled, depressurized, and isolated before servicing.
          </p>

        `;

    }


    // COMPRESSOR

    else if(input === "compressor"){

        resultBox.innerHTML = `

        <h3>Air Compressor</h3>

        <p>
        <strong>Oil Change:</strong>
        Every 60 Days
        </p>

        <p>
        <strong>Filter Replacement:</strong>
        Monthly
        </p>

        <p>
        <strong>Pressure Check:</strong>
        Weekly
        </p>

        <p>
        <strong>Cooling Inspection:</strong>
        Every 30 Days
        </p>

        <p>
        <strong>Maintenance Type:</strong>
        Preventive Maintenance
        </p>
        <p><strong>Safety Check :</strong>
         Drain compressed air and switch off the compressor before maintenance.
         </p>

        `;

    }


    // NOT FOUND

    else{

        resultBox.innerHTML = `

        <h3>
        Machine Not Found
        </h3>

        <p>
        Search:
        motor, pump,
        boiler, compressor
        </p>

        `;

    }

});



// ======================================
// MACHINE CHANGE
// ======================================

function changeMachine(type){

    const title =
    document.getElementById(
        "machineTitle"
    );

    const desc =
    document.getElementById(
        "machineDescription"
    );

    const specs =
    document.getElementById(
        "machineSpecs"
    );


    // MOTOR

    if(type === "motor"){

        createMotor();

        title.innerHTML =
        "Industrial Motor";

        desc.innerHTML =
        "Industrial motor converts electrical energy into mechanical energy.";

        specs.innerHTML = `
        <li>Lubrication Every 30 Days</li>
        <li>Bearing Inspection Weekly</li>
        <li>Temperature Monitoring</li>
        `;

    }


    // PUMP

    else if(type === "pump"){

        createPump();

        title.innerHTML =
        "Hydraulic Pump";

        desc.innerHTML =
        "Hydraulic pump transfers industrial fluids.";

        specs.innerHTML = `
        <li>Seal Inspection Monthly</li>
        <li>Pressure Testing</li>
        <li>Leakage Checking</li>
        `;

    }


    // BOILER

    else if(type === "boiler"){

        createBoiler();

        title.innerHTML =
        "Industrial Boiler";

        desc.innerHTML =
        "Industrial boiler generates steam.";

        specs.innerHTML = `
        <li>Tube Cleaning</li>
        <li>Pressure Monitoring</li>
        <li>Valve Inspection</li>
        `;

    }


    // COMPRESSOR

    else if(type === "compressor"){

        createCompressor();

        title.innerHTML =
        "Air Compressor";

        desc.innerHTML =
        "Air compressor stores compressed air.";

        specs.innerHTML = `
        <li>Oil Change</li>
        <li>Filter Replacement</li>
        <li>Cooling Inspection</li>
        `;

    }

}


// RESIZE FIX

window.addEventListener("resize", () => {

    camera.aspect =
    container.offsetWidth /
    container.offsetHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(

        container.offsetWidth,

        container.offsetHeight

    );

});
/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle =
document.getElementById("themeToggle");

/* LOAD SAVED THEME */

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    themeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}

/* BUTTON CLICK */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    /* LIGHT MODE */

    if(document.body.classList.contains("light-mode")){

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem(
            "theme",
            "light"
        );

    }

    /* DARK MODE */

    else{

        themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem(
            "theme",
            "dark"
        );

    }

});
/* DARK LIGHT MODE */

document.addEventListener("DOMContentLoaded", () => {

    const themeToggle =
    document.getElementById("themeToggle");

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){

            themeToggle.innerHTML = "☀";

        }

        else{

            themeToggle.innerHTML = "🌙";

        }

    });

});
/* =====================================
   DARK LIGHT MODE
===================================== */

function toggleTheme(){

    document.body.classList.toggle("light-mode");

    const button =
    document.getElementById("themeToggle");

    if(document.body.classList.contains("light-mode")){

        button.innerHTML = "☀";

    }

    else{

        button.innerHTML = "🌙";

    }

}