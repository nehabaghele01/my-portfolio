function Experience(){

const experience=[

{
role:"Web Development Intern",
company:"VaultofCodes",
year:"Aug 2025",

desc:
"Worked on responsive web applications using HTML, CSS and JavaScript. Implemented UI components, form validation and API integration while improving frontend development skills through real-world projects."
},


{
role:"Programming Tactics Intern",
company:"SATI",
year:"Jun 2025",

desc:
"Completed programming internship focused on problem solving and algorithms. Solved coding problems using C++ and Python and improved knowledge of data structures, debugging and logical thinking."
}

]


return(

<section id="experience" className="experience">


<h2>
Experience
</h2>



<div className="experience-list">


{
experience.map((item,index)=>(


<div className="experience-card" key={index}>


<div className="experience-header">

<h3>
{item.role}
</h3>


<span>
{item.year}
</span>


</div>



<h4>
{item.company}
</h4>



<p>
{item.desc}
</p>


</div>


))

}


</div>


</section>

)

}

export default Experience;