function searchingD(data, searchObj){
    console.log("object",Object.keys(searchObj),Object.values(searchObj))
   
    if (typeof data !== 'object' || data === null) {
        return null;
    }
   
    for (let key in data) {
        if (data.hasOwnProperty(key)) {
            if (typeof data[key] === 'object') {
                console.log("compare",JSON.stringify(data[key]),JSON.stringify(searchObj))
                if (JSON.stringify(data[key]) === JSON.stringify(searchObj)) {
                    return data[key];
                } else {
                    let result = searchingD(data[key], searchObj);
                    if (result !== null) {
                        return result;
                    }
                }
            }
        }
    }
    return null;
}
let data = {
    "documentation": {
        "sections": [
            {
                "id": "section1",
                "name": "Ingestion",
                "title": "Getting Started",
                "content": "contnet for section1",
                "keywords": ["introduction", "setup", "getting started"],
                "images": [
                    {
                        "url": "https://sgrm-oedc.com/images/test.png",
                        "description": "creation screen"
                    }
                ],
                "links": [
                    {
                        "url": "https://oedc-sgrm.com/docs/getting_started",
                        "description": "Full Getting Started Guide"
                    }
                ],
                "faqs": [
                    {
                        "question": "How do I create ingestion?",
                        "answer": "To sign up, click on the 'Add +' button on the ingestion page and fill in the required information."
                    },
                    {
                        "question": "Is there a free trial?",
                        "answer": "Yes, we offer a 14-day free trial. No credit card required."
                    }
                ],
                "subsections": [
                    {
                        "id": "section1-1",
                        "name": "MQTT",
                        "title": "Creating an MQTT",
                        "content": "Steps to create an MQTT Connection.",
                        "keywords": ["MQTT", "Streaming", "Dataset"],
                        "images": [
                            {
                                "url": "https://oedc-sgrm.com/images/Ingestion_creation.png",
                                "description": "Ingestion creation process"
                            }
                        ],
                        "links": [
                            {
                                "url": "https://confluence.com/docs/ingestion_creation",
                                "description": "Detailed Ingestion Creation Guide"
                            }
                        ],
                        "faqs": [
                            {
                                "question": "Do I need to verify my email?",
                                "answer": "Yes, you need to verify your email to activate your account."
                            },
                            {
                                "question": "What if I don't receive the verification email?",
                                "answer": "Check your spam folder or request a new verification email from the sign-up page."
                            }
                        ],
                        "subsections": []
                    },
                    {
                        "id": "section1-2",
                        "name": "AzureEventHub",
                        "title": "Creating an AzureEventHub",
                        "content": "Steps to create an AzureEventHub Connection.",
                        "keywords": ["AzureEventHub", "Streaming", "Dataset"],
                        "images": [
                            {
                                "url": "https://oedc-sgrm.com/images/Ingestion_creation.png",
                                "description": "AzureEventHub Ingestion creation process"
                            }
                        ],
                        "links": [
                            {
                                "url": "https://confluence.com/docs/ingestion_creation",
                                "description": "Detailed AzureEventHub Ingestion Creation Guide"
                            }
                        ],
                        "faqs": [],
                        "subsections": []
                    }
                ]
            }
        ]
    }
}

let result = searchingD(data,{"url":"AzureEventHub"})
console.log("final",result)
