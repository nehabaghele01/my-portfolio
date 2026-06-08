function Hero(){

return(

<section id="home" className="hero">


<div className="hero-content">


<div className="hero-text">


<p className="welcome">
Welcome to my portfolio
</p>


<h1>
Hi, I'm
<span>
Neha Baghele
</span>
</h1>



<h2>
Software Developer
</h2>


<h3>
MERN Stack Developer
</h3>



<p className="desc">

B.Tech Computer Science student passionate about
Software Development, Data Structures & Algorithms
and building scalable real-world applications.

</p>




<div className="hero-buttons">


<a 
href="#projects"
className="btn primary"
>
View Projects
</a>



<a
href="/resume.pdf"
download
className="btn secondary"
>
Download Resume
</a>


</div>


</div>





<div className="hero-image">

<img 
src="/profile.png"
className="profile-img"
/>

</div>



</div>



</section>

)

}


export default Hero;