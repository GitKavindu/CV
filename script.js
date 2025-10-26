// ================= Main Entry Point =================
document.addEventListener("DOMContentLoaded",main)

function main(){
    //load data from json file
    fetch("data.json")
        .then((response)=> response.json())
        .then((data)=>{
            //create a simplified map of theme names to image urls for easy access
            const imageMap=data.profile.image.reduce((acc,obj)=>{
                const key= Object.keys(obj)[0];
                acc[key]= obj[key];
                return acc;
            },{});
           
            // Populate each section with json data
            populateProfile(data.profile,imageMap); // Pass imageMap to set the the initial image
            populateInterests(data.interests);
            populateExperience(data.experience);
            populateSkills(data.skills);
            populateEducation(data.education);
            populateProjects(data.projects);
            populatePortfolio(data.portfolio);
            //populateDetails(data.details);
            populateSoftSkills(data.soft_skills);

            // Initialize theme switcher and pass the image map for dynamic updates
           
            InitiateThemeSwitcher(imageMap);
             
        })
        .catch((error)=> console.error("Error fetching data: ",error));

    //initiate theme switcher
    //InitiateThemeSwitcher();
}

// ================= Theme Switcher =================
/**
 * Initializes theme switcher functionality.
 * @param {object} imageMap -A map of theme colors in image URLs.
 */
function InitiateThemeSwitcher(imageMap){
    
    const settingsTrigger=document.getElementById("settings-trigger");
    const settingspanel=document.getElementById("settings-panel");
    const overlay=document.getElementById("overlay")
    const colorSwatchesContainer=document.getElementById("color-swatches");

    //Theme options
    const themes= [
        {name: "black" , color : "#121212"},
        {name: "white" , color : "#ffffff"},
        {name: "red" , color : "#ff453a"},
        {name: "blue" , color : "#0a84ff"},
        {name: "green" , color : "#38d158"},
        {name: "yellow" , color : "#ffd60a"},
        {name: "purple" , color : "#bf5af2"},
    ];

    //Render theme color switches
    themes.forEach((theme)=>{
        const swatch=document.createElement("div");
        swatch.classList.add("swatch");
        swatch.style.backgroundColor=theme.color;
        swatch.dataset.theme=theme.name;

        colorSwatchesContainer.appendChild(swatch);

    });

    //toggle panel on gear click
    settingsTrigger.addEventListener("click",()=>{
        settingspanel.classList.toggle("open");
        overlay.classList.toggle("active");
    })

    //close an overlay click
    overlay.addEventListener("click",()=>{
        settingspanel.classList.remove("open");
        overlay.classList.remove("active");
    })

    //Apply selected theme
    colorSwatchesContainer.addEventListener("click", (e)=>{
        if(e.target.classList.contains("swatch")){
            const themeName = e.target.dataset.theme;
            applyTheme(themeName)
            settingspanel.classList.remove("active")
        }
    })

    //Helper: Apply theme
    const applyTheme=(themeName) => {
        document.body.dataset.theme=themeName;
        localStorage.setItem("selectedTheme" ,themeName)
        updateActiveSwatch(themeName);

        //Update profile image based on theme
        const profileImg=document.getElementById("profile-img");
        
        if(profileImg && imageMap[themeName]){
            profileImg.src =imageMap[themeName];
        }
    }

    //Helper: Highlight active swatch
    const updateActiveSwatch=(themeName)=>{
        document.querySelectorAll(".swatch").forEach((sw)=>{
            sw.classList.remove("active");
            if(sw.dataset.theme === themeName){
                sw.classList.add("active"); 
            }
        })
    }

    //load previously saved theme
    const loadTheme = () => {
        const savedTheme = localStorage.getItem("selectedTheme");
        if(savedTheme){
            applyTheme(savedTheme);
        }
        else{
            updateActiveSwatch("black")
        }

    };

    loadTheme();


}
// ================= Profile Section =================
/**
 * Populate the profile section and sets the initial profile page.
 * @param {object} profile -The profile data object
 * @param {object} imageMap A map of image names to image urls
 */

function populateProfile(profile,imageMap){
    const container = document.getElementById("profile");
    const initialImage = imageMap["black"];
    container.innerHTML= `
        <img src="${initialImage}" alt="${profile.name}" class="profile-img" id="profile-img" loading="lazy" >
        <div>
            <h1>${profile.name}</h1>
            <p>
               ${profile.bio}
            </p>
        </div>
    `
}

// ================= Interests Section =================
function populateInterests(interests){
    const container=document.getElementById("interests");
    const tagHTML= interests.map((item) => `
        <div class="tag">${item.name}</div>`
    ).join("");
    container.innerHTML=`<h2>Interests</h2><div class="tags-container">${tagHTML}</div>`
}

// ================= Experience Section =================
function populateExperience(experience){
    experience.forEach((job) =>{
        const container=document.getElementById(`experience`);
        const pointsHtML=job.points.map((point)=>`<li>${point}</li>`).join("");
        container.innerHTML = container.innerHTML+`
        <div class="experience-header">
            <h3>${job.company}</h3>
            <span>${job.period}</span>                    
        </div>
        <h4>${job.role}</h4>
        <ul>${pointsHtML}</ul><br>`
    })
    
}

// ================= Skills Section =================
function populateSkills(skills){
    //Language and frameworks
    const langContainer=document.getElementById("design-tools");
    const langIcons= skills.languages_frameworks.map((lang)=>`
        <div class="tooltip-container">
            <img src="${lang.icon}" alt="${lang.name}" class="icon-img">
            <span class="tooltip-text">${lang.name}</span>
        </div>
    `)
    .join("")

    langContainer.innerHTML=`<h2>Frontend Technologies</h2><div class="icons-container">${langIcons}</div>`

    //Backend and Databases
    const backendContainer=document.getElementById("editing-tools");
    const backendIcons=skills.backend_databases.map((lang)=>`
        <div class="tooltip-container">
            <img src="${lang.icon}" alt="${lang.name}" class="icon-img">
            <span class="tooltip-text">${lang.name}</span>
        </div>
    `).
    join("");
    backendContainer.innerHTML=`<h2>Backend & Databases</h2><div class="icons-container">${backendIcons}</div>`

     //Tools & Platforms
    const languagesContainer=document.getElementById("languages");
    const languagesIcons=skills.tools_platforms.map((lang)=>`
        <div class="tooltip-container">
            <img src="${lang.icon}" alt="${lang.name}" class="icon-img">
            <span class="tooltip-text">${lang.name}</span>
        </div>
    `).
    join("");
    languagesContainer.innerHTML=`<h2>Tools & Platforms</h2><div class="icons-container">${languagesIcons}</div>`
}

// ================= Education Section =================
function populateEducation(education){
    
    const container=document.getElementById(`education`);
    const educationHTML =education.map((edu)=> `
        <div class="education-item">
            <div class="education-info">
                <h3>${edu.level}</h3>
                <p>${edu.year}</p>
                <p>${edu.details}</p>                
                <p>${edu.institution}</p>
            </div>
            
        </div>`
    ).join("");
    container.innerHTML=`<h2>Education</h2>${educationHTML}`
}

// ================= Projects Section =================
function populateProjects(projects){
    const container=document.getElementById("projects")
    const points=projects.map((proj)=> `
        <div class="project-item">
            <img src="${proj.image}" alt="${proj.title}">
            <div class="project-info">
                <h3>${proj.title}</h3>
                <p>${proj.description}</p>
            </div>
            <a href="${proj.link}" target="_blank" rel="noopener noreferrer" class="project-view-link">View</a>
        </div>`
    ).join("");

    container.innerHTML=`<h2>Projects</h2>${points}`
}

// ================= Portfolio Section =================
function populatePortfolio(portfolio){
    const container=document.getElementById("portfolio")
    const projectsHtML=portfolio.map((proj)=> `
        <a href="${proj.url}" target="_blank" class="icon-link">
            <img src="${proj.icon}" alt="${proj.name}" class="icon-img">
            <span>${proj.name}</span>
        </a>`
    ).join("");

    container.innerHTML=`<h2>Portfolio</h2><div class="portfolio-links">${projectsHtML}</div>`

}

// ================= Details Section =================
function populateDetails(details){
    const container=document.getElementById("details");
    const detailsHTML= details.map((item)=>{
        const content=item.icon
            ? `<img src="${item.icon}" alt="${item.type}" class="icon-img"> <span>${item.value}</span>`
            : `<span>${item.value}</span>`;
        
            return item.url
                ? `<a href="${item.url}" class="tag">${item.url}</a>`
                : `<div class="tag">${content}</div>`
    })
    .join("");

    container.innerHTML=`<h2>Details</h2><div class="details-items">${detailsHTML}</div>`;
}

// ================= Soft skills Section =================
function populateSoftSkills(soft_skills){
    const container=document.getElementById("soft-skills");
    const tagHTML= soft_skills.map((item) => `
        <div class="tag">${item.name}</div>`
    ).join("");
    container.innerHTML=`<h2>Soft Skills</h2><div class="tags-container">${tagHTML}</div>`
}


