function Skills(){

const skills=[
"HTML",
"CSS",
"JavaScript",
"React",
"Node.js",
"Express.js",
"MongoDB",
"C++",
"DSA",
"Git & GitHub"
]


return(

<section id="skills" className="skills">


<div className="skills-container">


<h2>
Skills
</h2>


<div className="skill-grid">


{
skills.map((skill,index)=>(

<div 
className="skill-card"
key={index}
>

{skill}

</div>

))
}


</div>


</div>


</section>

)

}


export default Skills;