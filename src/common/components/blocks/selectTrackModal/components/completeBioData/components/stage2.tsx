
import { Formik, FormikErrors } from 'formik';
import React from 'react'
import Button from '../../../../../elements/button';
import Input2 from '../../../../../elements/input2';
import Radio from '../../../../../elements/radio';
import Select from '../../../../../elements/select';

type InitialProps = {
    school: string;
    course: string;
    level: string;
};

type Props = {
    handleChangeStep: (currentStep: string, nextStep: string, data: object) => void;
    data: any
}

const Stage2 = ({ data, handleChangeStep }: Props) => {
    const initialValues: InitialProps = {
        school: "",
        course: "",
        level: ""
    }

    const validate = (values: InitialProps) => {
        const errors: FormikErrors<InitialProps> = {};

        if (!values.school) {
            errors.school = "Required"
        }

        if (!values.level) {
            errors.level = "Required"
        }
        return errors;
    };

    return (
        <Formik
            initialValues={initialValues}
            validate={validate}
            onSubmit={async (values, actions) => {
                handleChangeStep("step2", "step3", values);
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
                        <Input2
                            label="Your school name"
                            name="school"
                            value={values.school}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            type='text'
                        />
                    </div>

                    <div className=''>
                        {/* If not secondary school student */}
                        {
                            data?.step1?.profile !== "I am a secondary school student" && <Input2
                                label="Course of Study"
                                name="course"
                                value={values.course}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                type='text'
                            />
                        }

                    </div>

                    <div className=''>
                        <Input2
                            label="What level/class are you?"
                            name="level"
                            placeholder=''
                            value={values.level}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            type='text'
                            error={errors.level}
                        />
                    </div>

                    {/* <div className="">
                        <Select
                            label="What level are you?"
                            name="level"
                            value={values.level}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={
                                <>
                                    <option value="100">100</option>
                                    <option value="200">200</option>
                                    <option value="300">300</option>
                                    <option value="400">400</option>
                                    <option value="500">500</option>
                                    <option value="600">600</option>
                                    <option value="Final Year">Final Year</option>
                                </>
                            }
                            error={errors.level}
                        />
                    </div> */}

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

export default Stage2