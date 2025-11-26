class Course{
    constructor({id, title, department, level, credits, instructor, description, semester}){
        this.id=id
        this.title=title
        this.department=department
        this.level=level
        this.credits=credits
        this.instructor=instructor
        this.description=description
        this.semester=semester
    }
}
const seasonOrder = {"Fall": 1, "Winter": 2, "Spring": 3}
function displayInfo(list){
    let table = document.getElementById("courseList")
    table.innerHTML = ""
    for(let e of list){
        let div = document.createElement("li")
        div.textContent = `${e.id}`
        table.appendChild(div)
        div.addEventListener("click", ()=>showDetails(e))
    }
}
function formatKey(key){
    return key.charAt(0).toUpperCase()+key.slice(1)
}
function showDetails(elem){
    let description = document.getElementById("info")
    description.innerHTML=""
    let isFirst=false
    for(let key in elem){
        if(isFirst){
            let formatted = formatKey(key)
            const div = document.createElement("div")
            div.className="property-box"
            div.innerHTML=`<p><strong>${formatted}:</strong> ${elem[key]}</p>`
            description.appendChild(div)
        }else{
            let formatted = formatKey(key)
            const div = document.createElement("div")
            div.className="property-box"
            div.innerHTML=`<p><strong>${elem[key]}</strong></p>`
            description.appendChild(div)
            isFirst=true

        }
    }
}
document.getElementById("fileInput").addEventListener("change", (event)=>{
        const file = event.target.files[0]
        if(!file){return}
        const reader = new FileReader()
        reader.onload = (e) =>{
            try{
                var coursesJSON = JSON.parse(e.target.result)
                const courses = coursesJSON.map(c => new Course(c))
                let depts = courses.reduce((prev, curr)=>{
                    if(!prev.includes(curr.department)){
                        prev.push(curr.department)
                    }
                    return prev
                }, [])
                let subj = document.getElementById("dptSelect")
                subj.addEventListener("change", ()=>filterCourses())
                for(let dept of depts){
                        let opt = document.createElement("option")
                        opt.textContent = dept
                        opt.value = dept
                        subj.appendChild(opt)
                }
                let levels = courses.reduce((prev, curr)=>{
                    if(!prev.includes(curr.level)){
                        prev.push(curr.level)
                    }
                    return prev
                }, [])
                let lv = document.getElementById("lvSelect")
                lv.addEventListener("change", ()=>filterCourses())
                for(let lev of levels){
                    let opt = document.createElement("option")
                    opt.textContent = lev
                    opt.id = lev
                    lv.appendChild(opt)
                }
                let profs = courses.reduce((prev, curr)=>{
                    if(!prev.includes(curr.instructor)){
                        prev.push(curr.instructor)
                    }
                    return prev
                }, [])
                let prof = document.getElementById("profSelect")
                prof.addEventListener("change", ()=>filterCourses())
                for(let instr of profs){
                    let opt = document.createElement("option")
                    opt.textContent = instr
                    opt.id = instr
                    prof.appendChild(opt)
                }
                let creds = courses.reduce((prev, curr)=>{
                    if(!prev.includes(curr.credits)){
                        prev.push(curr.credits)
                    }
                    return prev
                }, [])
                let credit = document.getElementById("credSelect")
                credit.addEventListener("change", ()=>filterCourses())
                for(let cred of creds){
                    let opt = document.createElement("option")
                    opt.textContent = cred
                    opt.id = cred
                    credit.appendChild(opt)
                }
                let sortby = document.getElementById("sortBy")
                sortby.addEventListener("change", ()=>filterCourses())
                let atoztitle = document.createElement("option")
                atoztitle.textContent = "Title (A to Z)"
                atoztitle.value = "azt"
                sortby.appendChild(atoztitle)
                let ztoatitle = document.createElement("option")
                ztoatitle.textContent = "Title (Z to A)"
                ztoatitle.value = "zat"
                sortby.appendChild(ztoatitle)
                let atozid = document.createElement("option")
                atozid.textContent = "ID (A to Z)"
                atozid.value = "azid"
                sortby.appendChild(atozid)
                let ztoaid = document.createElement("option")
                ztoaid.textContent = "ID (Z to A)"
                ztoaid.value = "zaid"
                sortby.appendChild(ztoaid)
                let esem = document.createElement("option")
                esem.textContent = "Semester (Earliest first)"
                esem.value = "semearly"
                sortby.appendChild(esem)
                let lsem = document.createElement("option")
                lsem.textContent = ("Semester (Latest First)")
                lsem.value = ("semlate")
                sortby.appendChild(lsem)
                const courseList = document.getElementById("courseList")
                filterCourses()
                function filterCourses(){
                    const selDep = subj.value
                    const selLev = lv.value
                    const selProf = prof.value
                    const selCred = credit.value
                    let filtered = courses
                    if(subj.value!=""){
                        filtered = filtered.filter(c=>c.department===selDep)
                    }
                    if(lv.value!=""){
                        filtered = filtered.filter(c=>c.level==selLev)
                    }
                    if(prof.value!=""){
                        filtered = filtered.filter(c=>c.instructor===selProf)
                    }
                    if(credit.value!=""){
                        filtered = filtered.filter(c=>c.credits==selCred)
                    }
                    switch(sortby.value){
                        case 'azt':
                            filtered = filtered.sort((a,b)=>a.title.localeCompare(b.title))
                            break;
                        case 'zat':
                            filtered = filtered.sort((a,b)=>b.title.localeCompare(a.title))
                            break;
                        case 'azid':
                            filtered = filtered.sort((a,b)=>a.id.localeCompare(b.id))
                            break;
                        case 'zaid':
                            filtered = filtered.sort((a,b)=>b.id.localeCompare(a.id))
                            break;
                        case 'semearly':
                            filtered = filtered.sort((a,b)=>{
                                const [seasonA, yearA] = a.semester.split(" ")
                                const [seasonB, yearB] = b.semester.split(" ")
                                const valA = seasonOrder[seasonA]+parseInt(yearA)*10
                                const valB = seasonOrder[seasonB]+parseInt(yearB)*10
                                return valA-valB
                            })
                            break;
                        case 'semlate':
                            filtered = filtered.sort((a,b)=>{
                                const [seasonA, yearA] = a.semester.split(" ")
                                const [seasonB, yearB] = b.semester.split(" ")
                                const valA = seasonOrder[seasonA]+parseInt(yearA)*10
                                const valB = seasonOrder[seasonB]+parseInt(yearB)*10
                                return valB-valA
                            })
                            break;
                        default:
                            break;
                    }
                    displayInfo(filtered)
                }
            }catch(err){
                alert("Invalid JSON File! Please Try Again!")
            }
        }
        reader.readAsText(file)
    }
)