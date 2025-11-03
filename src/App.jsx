import React from 'react'
import Card from './components/Card';
import User from './components/User.jsx';
import './App.css';

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "React Native Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "New York, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$125/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "10 days ago",
      post: "iOS Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Cupertino, USA"
    },

    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "React Native Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "New York, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$125/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "3 days ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$95/hr",
      location: "Los Angeles, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "2 weeks ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Seattle, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "6 days ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$120/hr",
      location: "Singapore"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "8 days ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$160/hr",
      location: "London, UK"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "4 weeks ago",
      post: "Software Engineer Intern",
      tag1: "Internship",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Dublin, Ireland"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "2 days ago",
      post: "Product Designer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$105/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "3 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$135/hr",
      location: "Berlin, Germany"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "9 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$115/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "1 week ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$150/hr",
      location: "Mountain View, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "10 weeks ago",
      post: "Backend Developer Intern",
      tag1: "Internship",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Singapore"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "2 days ago",
      post: "Cloud Architect",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$155/hr",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "4 days ago",
      post: "Security Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$145/hr",
      location: "San Francisco, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$125/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "10 days ago",
      post: "iOS Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "7 weeks ago",
      post: "QA Automation Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$100/hr",
      location: "Toronto, Canada"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "5 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$90/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "6 weeks ago",
      post: "Technical Program Manager",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$160/hr",
      location: "London, UK"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "8 days ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$80/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "System Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "9 days ago",
      post: "UI Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "New York, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "12 days ago",
      post: "DevOps Specialist",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$125/hr",
      location: "Tokyo, Japan"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "3 weeks ago",
      post: "Game Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$100/hr",
      location: "Seattle, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "1 day ago",
      post: "Android Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "London, UK"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Frontend Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$75/hr",
      location: "Berlin, Germany"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "Software Tester",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$70/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "9 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$150/hr",
      location: "Los Angeles, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "8 weeks ago",
      post: "AI Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$125/hr",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "3 days ago",
      post: "Security Analyst",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$115/hr",
      location: "Pune, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$120/hr",
      location: "Singapore"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "4 weeks ago",
      post: "Data Scientist",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$145/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$125/hr",
      location: "London, UK"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Data Analyst",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$65/hr",
      location: "Delhi, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "9 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "4 days ago",
      post: "Web Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$90/hr",
      location: "Paris, France"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "6 days ago",
      post: "Data Visualization Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$135/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "1 day ago",
      post: "Cloud Support Associate",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$80/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "5 days ago",
      post: "Machine Learning Researcher",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$165/hr",
      location: "San Jose, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "7 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$115/hr",
      location: "Toronto, Canada"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "8 weeks ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$85/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "3 weeks ago",
      post: "Site Reliability Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$155/hr",
      location: "New York, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 days ago",
      post: "Content Strategist",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$75/hr",
      location: "Dublin, Ireland"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$120/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Tokyo, Japan"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$115/hr",
      location: "Los Angeles, USA"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "7 days ago",
      post: "Game UI Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$70/hr",
      location: "London, UK"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "1 week ago",
      post: "Research Scientist",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$160/hr",
      location: "Zurich, Switzerland"
    },
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "VR Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$135/hr",
      location: "Los Angeles, USA"
    }
  ];



  console.log(jobOpenings)
  return (
    <div className='parent'>
      {/* <h1>Hello Adarsh</h1> */}

      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} datePosted={elem.datePosted} pay={elem.pay} location={elem.location} brandLogo={elem.brandLogo} />
        </div>
      })}
    </div>
  )
}

export default App;