import { useState } from 'react'
import Question from './Questions';

function App() {

  const data = [
    {
      id: 1,
      question: "Why is Airhelp asking me for Money to get My compensation ?",
      answer: " AirHelp and our official partners will never ask you to send us money in order to get your airline compensation. But unfortunately, phishing scammers have been known to target AirHelp customers, asking for money to proceed with a claim."
    },
    {
      id: 2,
      question: "Will I have still to pay if the case is lost in Court ?",
      answer: "AirHelp works on a “no win, no fee” basis. So if we don’t win the case in court, we won’t charge you any fee for our services — that’s part of AirHelp’s promise."
    },
    {
      id: 3,
      question: "How do I download or Print the Document that You send me",
      answer: "You will find the requested document(s) attached to the email you receive from us. Simply click on the document and save it to your device. Once downloaded, you can print it using your home printer, or if you don’t have one at home, at any shop that offers a printing service. In case you need any further assistance, please ask your network administrator."
    },
    {

      id: 4,
      question: "Is there a time limit in which to file a clam for a disrupted flight ?",
      answer: " In the EU, you generally have up to 3 years from the date of the flight disruption to submit your claim. However, this varies by country."
    },
    {
      id: 5,
      question: "what are extraordinary circumstances ?",
      answer: "Extraordinary circumstances refer to any events outside of the airline’s control that have resulted in a flight disruption. These are situations where a disruption could not have been avoided, even if the airline had taken all reasonable measures.."
    },
    {
      id: 6,
      question: "Does weather affect compensation eligibility?",
      answer: " Yes, flights disrupted by extreme weather conditions are not eligible for compensation. Airlines may cancel or delay flights if environmental conditions could affect their passengers’ safety."
    }
  ];
  const[showSelected,setShowSelected] = useState(null);
  const showanswer = (index) =>
  setShowSelected(index === showSelected ? null : index);

  return (
    <>
   <header className="flex items-center justify-start gap-6 bg-white mt-2 ml-33 p-4 ">
  
        
  {/* Logo */}
  <h1 className="text-blue-600 font-bold text-3xl mt-0.5">
    Airhelp
  </h1>

  {/* Navigation */}
  <nav>
    <ul className="flex items-center gap-6 mt-2.5">
      <li><a href="#" className="text-blue-800 hover:text-blue-800">Get Compensation</a></li>
      <li><a href="#" className="text-blue-800 hover:text-blue-800">Airhelp+ Flight Protection</a></li>
      <li><a href="#" className="text-blue-800 hover:text-blue-800" >Know Your Rights </a></li>
      <li><a href="#" className="text-blue-800 hover:text-blue-800">Get Free App</a></li>
      <li><a href="#" className="text-blue-800 hover:text-blue-800">About us</a></li>
          </ul>  
        </nav>
        <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Sign In
        </button>

      </header>

      <section className="flex items-center justify-center  bg-[#0d3073]">
        <div className="text-center">
          <h1 className="text-13 font-bold text-blue-500 mb-4 mt-25">Help Center</h1>
          <p className="text-5xl font-bold text-white mb-6">How Can we Help ?</p>
          <input 
  type="text" 
  placeholder="Search for an Answer.."
  className="border border-gray-300 rounded-lg px-4 py-2 w-80 focus:outline-none focus:ring-2 focus:bg-white mb-35"
/>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 ml-4">
            Search
          </button>
        </div>
      </section>  
  
      <section>
        <div className='h-screen p-40 bg-white text-blue-950'>
          <div className='space-y-12'>
            <h1 className='text-5xl font-bold'> Most Frequent Questions</h1>
            <div>
              {data.map((d, index) => {
                  return (
                    <Question key={d.id}   data={d} onClick={()=>showanswer(index)} isOpen={showSelected === index}/>
                  )
                })}
          </div>
          </div>
          </div>
      </section>
    
    </>
  )
};


export default App
