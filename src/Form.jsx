import { useState } from "react";

const Form = () => {
    const [firstNameError, setFirstNameError] = useState('');
    const [lastNameError, setLastNameError] = useState('');

    
    const ValidateFirstName = (e) => {
        setFirstNameError('');
        let firstname = e.target.value.trim();

        if (firstname === "" || !isNaN(firstname)) {
            setFirstNameError('Please Enter a valid First Name');
        }

        if (firstname.length > 20) {
            setFirstNameError('First Name must not be more than 20 characters');
        }

        if (firstname.length < 3) {
            setFirstNameError('First Name must not be less than 3 characters');
        }
    };

    const ValidateLastName = (e) => {
        setLastNameError('');
        let lastname = e.target.value.trim();

        if (lastname === "" || !isNaN(lastname)) {
            setLastNameError('Please Enter a valid Last Name');
        }

        if (lastname.length > 20) {
            setLastNameError('Last Name must not be more than 20 characters');
        }

        if (lastname.length < 3) {
            setLastNameError('Last Name must not be less than 3 characters');
        }
    };

    return (
        <div className="w-[50%] mx-auto p-5 m-4 bg-white">
            <ul id="errors">
                
            </ul>

            <form className="grid gap-4" id="form">
                    <div className="grid">
                        <label htmlFor="firstname" className="text-2xl">
                            FirstName 
                        </label>
                        <input type="text" className="text-xl" name="firstname" id="firstname"  onInput={ValidateFirstName}/>    
                        <p className="text-red-500 text-xl" id="firstname_error">{firstNameError}</p>                        
                    </div>
                    <div className="grid">
                        <label htmlFor="lastname" className="text-2xl">
                            LastName 
                        </label>
                        <input type="text" name="lastname" className="text-xl" id="lastname" onInput={ValidateLastName}/>
                        <p className="text-red-500 text-xl" id="lastname_error">{lastNameError}</p>
        
                    </div>
                    <div className="grid">
                        <label htmlFor="email" className="text-2xl">
                            Email 
                        </label>
                        <input type="text" name="email" className="text-xl" id="email" />
                        <p className="text-red-500 text-xl" id="email_error"></p>
                    </div>
                    <div className="grid">
                        <label htmlFor="phone" className="text-2xl">
                            Phone Number 
                        </label>
                        <div className="inline">
                            <span>+234</span>
                            <input type="text" name="phone" id="phone" className="inline-block w-full text-xl" />
                        </div>
                        <p className="text-red-500 text-xl" id="phone_error"></p>
                    </div>
                    <div className="grid">
                        <label htmlFor="age" className="text-2xl">
                            Age
                        </label>
                        <input type="number" name="age" className="text-xl" id="age"/>
                        <p className="text-red-500 text-xl" id="age_error"></p>
                    </div>
                    <div className="grid">
                        <label htmlFor="password" className="text-2xl">
                            Password 
                        </label>
                        <input type="password" name="password" className="text-xl" id="password"/>
                        <p className="text-red-500 text-xl" id="password_error"></p>
                    </div>
                    <div className="grid">
                        <label htmlFor="password_confirm" className="text-2xl">
                            Confirm Password 
                        </label>
                        <input type="password" name="password_confirm" className="text-xl" id="password_confirm"/>
                        <p className="text-red-500 text-xl" id="password_confirm_error"></p>
                    </div>
                    <div className="flex justify-between items-center">
                        <label htmlFor="terms" className="text-2xl">
                            I agree to terms and conditions
                        </label>
                        <input type="checkbox" name="terms"  className="w-5 h-5 text-black bg-neutral-secondary-medium border-default-medium rounded-xs ring-offset-neutral-primary focus:ring-2 focus:ring-black" />
                        <p className="text-red-500 text-xl" id="terms_error"></p>
                    </div>
        
                    <button type="submit" value="Search" className="p-3 rounded-md bg-gray-500 text-white hover:bg-black cursor-pointer">Submit</button>
        
            </form>
    </div>
    )
}

export default Form;