import React, { useState } from 'react';
import H5 from '../text-components/H5';
import InputField from './InputField';
import { hideComplaintDetail } from '../redux-store/showComplaintDetailReducer';
import Button from './Button';
import { useDispatch } from 'react-redux';

const PersonalDetailForm = () => {
    const dispatch = useDispatch();
    const [data, setData] = useState(
        {
            firstName: "",
            lastName: "",
            email: "",
            mobileNumber: "",
            district: "Chandrapur",
            tehsil: "",
            areaType: "urban",
            city: "",
            grampanchayat: "",
            pinCode: "",
            landmark: ""

        }
    );

    return (
        <div className="personal_detail_form">
            <div className="row">
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>First Name</H5>
                    <InputField type="text" name="firstName" value={data?.firstName} disabled />
                </div>
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Last Name</H5>
                    <InputField type="text" name="lastName" value={data?.lastName} disabled />
                </div>
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Email</H5>
                    <InputField type="email" name="complaintType" value={data?.email} disabled />
                </div>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Mobile Number</H5>
                    <InputField type="number" name="mobileNumber" value={data?.mobileNumber} disabled />
                </div>
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>District</H5>
                    <InputField type="text" name="district" value={data?.district} disabled />
                </div>
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Tehsil</H5>
                    <InputField type="text" name="tehsil" value={data?.tehsil} disabled />
                </div>
            </div>
            <div className="row">
                <div className="col-lg-2 col-md-2 input_field">
                    <div className="form-check">
                        <input className="form-check-input" type="radio" name="areaType" value={data?.areaType} checked={data?.areaType === "urban" ? true : false} id="flexRadioDefault1" disabled />
                        <label className="form-check-label" for="flexRadioDefault1">
                            <H5>Urban</H5>
                        </label>
                    </div>
                </div>
                <div className="col-lg-2 col-md-2 input_field">
                    <div className="form-check">
                        <input className="form-check-input" type="radio" name="areaType" value={data?.areaType} checked={data?.areaType === "rural" ? true : false} id="flexRadioDefault1" disabled />
                        <label className="form-check-label" for="flexRadioDefault1">
                            <H5>Rural</H5>
                        </label>
                    </div>
                </div>
                {data?.areaType === "urban" ?
                    <div className="col-lg-4 col-md-4 input_field">
                        <H5>City</H5>
                        <InputField type="text" name="district" value={data?.city} disabled />
                    </div>
                    :
                    <div className="col-lg-4 col-md-4 input_field">
                        <H5>Gram Panchayat</H5>
                        <InputField type="text" name="tehsil" value={data?.grampanchayat} disabled />
                    </div>
                }
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Pin Code</H5>
                    <InputField type="number" name="pinCode" value={data?.pinCode} disabled />
                </div>
            </div>
            <div className="row">
                <div className="col-lg-8 col-md-8 input_field">
                    <H5>Landmark</H5>
                    <textarea name="landmark" className="form-control" disabled />
                </div>
            </div>
            <div className="button_group">
                <Button name="Cancel" onClick={() => dispatch(hideComplaintDetail())} />
            </div>
        </div>
    )
}

export default PersonalDetailForm;