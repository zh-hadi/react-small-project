import { Formik } from "formik";
import * as Yup from "yup";

const FormOne = () => {

    return (

      <Formik 
        initialValues={{
          firstname: '',
          lastname: '',
          email: '',
        }}

        validationSchema={Yup.object({
          firstname: Yup.string()
                    .required()
                    .max(5, 'Name length max 5'),
          lastname: Yup.string()
                  .required(),
          email: Yup.string()
                  .email()
                  .required()
        })}
        // validate={values => {

        //   const errors = {};

        //   if(!values.firstname) {
        //     errors.firstname = 'Sorry, this is required';
        //   }

        //   if(!values.lastname) {
        //     errors.lastname = 'Sorry, this is required';
        //   }
          
        //   if(!values.email) {
        //     errors.email = 'Sorry, this is required';
        //   }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)){
        //     errors.email = "Invalid Email";
        //   }
          
        //   return errors
        // }}

        onSubmit={(values)=> {
          console.log(values);
        }}
      >

          {(
            {
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
              /* and other goodies */
            }
          )=> (
            <div className="container">
              <div className="col-md-12 mt-5">
              <form onSubmit={handleSubmit}>
                <h4 className="mb-3">Personal information</h4>
        
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="firstname">First name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="firstname" 
                      name="firstname"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.firstname}
                    />
                    {errors.firstname && touched.firstname ? 
                      <span>{errors.firstname}</span>
                    : null}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="lastname">Last name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="lastname" 
                      name="lastname"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.lastname}
                    />
                    {errors.lastname && touched.lastname ? 
                      <span>{errors.lastname}</span>
                    : null}
                  </div>

                </div>
        
                <div className="mb-3">
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    id="email" 
                    name="email" 
                    placeholder="you@example.com"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.email}
                  />
                  {errors.email && touched.email ? 
                      <span>{errors.email}</span>
                    : null}
                </div>
        
          
                {/* <div className="row">
                  <div className="col-md-5 mb-3">
                    <label htmlFor="country">Country</label>
                    <select className="custom-select d-block w-100" id="country" name="country">
                      <option value="">Choose...</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="NL">Netherlands</option>
                    </select>
                  
                  </div>
                  <div className="col-md-4 mb-3">
                    <label htmlFor="state">State</label>
                    <select className="custom-select d-block w-100" id="state" name="state">
                      <option value="">Choose...</option>
                      <option value="california">California</option>
                      <option value="toronto">Toronto</option>
                      <option value="utrech">Utrech</option>
                    </select>
                  
                  </div>
                  <div className="col-md-3 mb-3">
                    <label htmlFor="zip">Zip</label>
                    <input type="text" className="form-control" id="zip" name="zip"/>
                  </div>
                </div> */}
        
                <hr className="mb-4"/>
                <button className="btn btn-primary btn-lg btn-block" type="submit">
                  Submit
                </button>
                <h2>Hello world</h2>
              </form>
              </div>
            </div>
          )}
      </Formik>
    );

}

export default FormOne;