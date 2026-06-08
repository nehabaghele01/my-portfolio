import { useState } from "react";
import axios from "axios";


function Contact(){


const [formData,setFormData]=useState({

name:"",
email:"",
message:""

});



const handleChange=(e)=>{

setFormData({

...formData,

[e.target.name]:e.target.value

})

}




const handleSubmit=async(e)=>{

e.preventDefault();


try{

await axios.post(
"http://localhost:5000/api/contact",
formData
);


alert("Message sent successfully");


setFormData({

name:"",
email:"",
message:""

});


}
catch(error){

alert("Something went wrong");

}


}



return(


<section id="contact" className="contact">


<div className="contact-container">


<h2>
Contact Me
</h2>



<form 
onSubmit={handleSubmit}
className="contact-form"
>


<input

name="name"

value={formData.name}

onChange={handleChange}

placeholder="Your Name"

/>



<input

name="email"

value={formData.email}

onChange={handleChange}

placeholder="Your Email"

/>




<textarea

name="message"

value={formData.message}

onChange={handleChange}

placeholder="Your Message"

rows="5"

/>



<button>

Send Message

</button>



</form>



</div>


</section>


)

}


export default Contact;

