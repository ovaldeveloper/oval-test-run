import { Formik, FormikErrors } from 'formik';
import React from 'react'
import Button from '../../../../../elements/button';
import Radio from '../../../../../elements/radio';
import Select from '../../../../../elements/select';

type InitialProps = {
    age: string;
    gender: string;
    profile: string;
};

type Props = {
    handleChangeStep: (currentStep: string, nextStep: string, data: object) => void
}

const Stage1 = ({ handleChangeStep }: Props) => {
    const initialValues: InitialProps = {
        age: "",
        gender: "",
        profile: ""
    }

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.age) {
            errors.age = "Required"
        }
        if (!values.gender) {
            errors.gender = "Required"
        }

        if (!values.profile) {
            errors.profile = "Required"
        }
        return errors;
    };

    return (
        <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={async (values, actions) => {
                if (values?.profile === "I am an undergraduate" || values?.profile === "I am a secondary school student") {
                    handleChangeStep("step1", "step2", values);
                } else {
                    handleChangeStep("step1", "step3", values);
                }
            }}
        >
            {({
                values,
                errors,
                handleChange,
                handleSubmit,
                handleBlur,
            }) => (
                <form onSubmit={handleSubmit}>
                    <div className=''>
                        <Radio
                            title="Select Age Range"
                            name='age'
                            value={values.age}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={["16 - 20", "21 - 25", "26 - 30", "30+"]}
                        />
                    </div>

                    <div className=''>
                        <Radio
                            title="Select Gender"
                            name='gender'
                            value={values.gender}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={["Male", "Female"]}
                        />
                    </div>
                    <div className="">
                        <Select
                            label="Kindly select the option that best describes your profile"
                            name="profile"
                            value={values.profile}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={
                                <>
                                 <option value="I am a secondary school student">I am a secondary school student</option>
                                    <option value="I am an undergraduate">I am an undergraduate</option>
                                    <option value="I am a graduate and I am awaiting the NYSC program">
                                        I am a graduate and I am awaiting the NYSC program
                                    </option>
                                    <option value="I am a graduate and I have completed the NYSC program">
                                        I am a graduate and I have completed the NYSC program
                                    </option>
                                    <option value="I am unemployed">I am unemployed</option>
                                    <option value="I am working but need a new skill">I am working but need a new skill</option>
                                </>
                            }
                            error={errors.profile}
                        />
                    </div>

                    <div className="flex justify-end mt-12 mb-8">
                        <Button
                            type='submit'
                            buttonStyle='primary'
                            name="NEXT"
                        />
                    </div>
                </form>
            )}
        </Formik>
    )
}

export default Stage1