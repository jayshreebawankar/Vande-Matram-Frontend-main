import React, { useState } from 'react'
import H5 from '../text-components/H5';
import InputField from './InputField';
import { hideComplaintDetail } from '../redux-store/showComplaintDetailReducer';
import Button from './Button';
import { useDispatch, useSelector } from 'react-redux';

const ComplaintInfoForm = ({ complaint }) => {
    const dispatch = useDispatch();
    const theme = useSelector((state) => state.darkWhiteThemeToggle.theme);
    const userDetail = useSelector((state) => state.userDetails);
    //get current url
    const fullUrl = window.location.href.split("/");
    const [show, setShow] = useState({ showAssignSection: false, showRatingSection: false, showReOpenSection: false });
    const [data, setData] = useState(
        {
            attachement: "",
            narration: "",
            asignTo: "sameDepartment",
            rating: "",
            feedback: "",
            department: "",
            subDepartment: "",
            level: "",
            reOpenReason: ""
        }
    );

    return (
        <div className="complaint_info_form">
            <div className="row">
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Complaint Type</H5>
                    <InputField type="text" name="complaintType" value={complaint?.complaintType} disabled />
                </div>
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Departement</H5>
                    <InputField type="text" name="department" value={complaint?.departmentName} disabled />
                </div>
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Sub Departement</H5>
                    <InputField type="text" name="subDepartment" value={complaint?.subDepartmentName} disabled />
                </div>
            </div>

            <div className="row">
                <div className="col-lg-4 col-md-4 input_field">
                    <H5>Post Name</H5>
                    <InputField type="text" name="post" value={complaint?.postName} disabled />
                    <div className="attachement">
                        <H5>Attachement : </H5>
                        <button title="Attachement uploaded by Applican't">View <i className="fa-regular fa-file-lines"></i></button>
                    </div>
                </div>
                <div className="col-lg-8 col-md-8 input_field">
                    <H5>Complaint Detail</H5>
                    <textarea className="form-control" value={complaint?.complaintDetails} style={{ color: `${theme === "WHITE" ? "#5F5553" : "#ffffff"}` }} disabled></textarea>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-4">
                    {![undefined, null, ""].includes(complaint?.attachment) &&
                        <div className="attachement mb-1">
                            <H5>Attachement By Office User : </H5>
                            <button title="Attachement uploaded by Office User">View <i className="fa-regular fa-file-lines"></i></button>
                        </div>
                    }
                </div>
                <div className="col-lg-8 col-md-8">
                    {![undefined, null, ""].includes(complaint?.narration) &&
                        <>
                            <H5>Narration By Department User :</H5>
                            <textarea className="form-control mt-1" value={complaint?.comment} style={{ color: `${theme === "WHITE" ? "#5F5553" : "#ffffff"}` }} disabled></textarea>
                        </>
                    }
                </div>
            </div>
            <div className="row mb-4">
                <div className="col-lg-4 col-md-4">
                    {/* {![undefined, null, ""].includes(complaint?.attachment) &&
                            <div className="attachement mb-1">
                                <H5>Attachement By Office User : </H5>
                                <button title="Attachement uploaded by Office User">View <i className="fa-regular fa-file-lines"></i></button>
                            </div>
                        } */}
                    <H5>Attachement : </H5>
                    <InputField type="file" value={data?.attachement} onChange={(event) => setData({ ...data, attachement: event.target.files[0] })} />
                </div>
                <div className="col-lg-8 col-md-8">
                    {/* <div>
                            <H5>Narration By Department User :</H5>
                            <textarea className="form-control mt-1" value={complaint?.comment} style={{ color: `${theme === "WHITE" ? "#5F5553" : "#ffffff"}` }} disabled></textarea>
                        </div> */}
                    <H5>Narration :</H5>
                    <textarea className="form-control" value="" onChange={(event) => setData({ ...data, narration: event.target.value })} style={{ color: `${theme === "WHITE" ? "#5F5553" : "#ffffff"}` }} placeholder="Enter Narration..."></textarea>
                </div>
            </div>
            {show?.showAssignSection &&
                <>
                    <div className="row assign_section">
                        <H5>Assign To:</H5>
                        <div className="col-lg-4 col-md-4 mt-2 mb-2">
                            <div className="form-check">
                                <input className="form-check-input" type="radio" name="sameDepartment" value="sameDepartment" onChange={(event) => setData({ ...data, asignTo: event.target.value })} checked={data.asignTo === "sameDepartment" ? true : false} id="flexRadioDefault1" />
                                <label className="form-check-label" for="flexRadioDefault1">
                                    <H5>Same Sub Department</H5>
                                </label>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 mt-2 mb-2">
                            <div className="form-check">
                                <input className="form-check-input" type="radio" name="otherDepartment" value="otherDepartment" onChange={(event) => setData({ ...data, asignTo: event.target.value })} checked={data.asignTo === "otherDepartment" ? true : false} id="flexRadioDefault1" />
                                <label className="form-check-label" for="flexRadioDefault1">
                                    <H5>Change Department/Sub Department</H5>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-lg-4 col-md-4">
                            {data?.asignTo === "sameDepartment" &&
                                <select className="form-select" onChange={(event) => setData({ ...data, level: event.target.value })}>
                                    <option value="">Select Level</option>
                                    <option value="II">II</option>
                                    <option value="III">III</option>
                                </select>
                            }
                            {data.asignTo === "otherDepartment" &&
                                <select className="form-select" onChange={(event) => setData({ ...data, department: event.target.value })}>
                                    <option value="">Select Department </option>
                                    <option value="II">Departement</option>
                                </select>
                            }
                        </div>
                        {data.asignTo === "otherDepartment" &&
                            <div className="col-lg-4 col-md-4">
                                <select className="form-select" onChange={(event) => setData({ ...data, subDepartment: event.target.value })}>
                                    <option value="">Select Sub Department </option>
                                    <option value="II">Sub Departement</option>
                                </select>
                            </div>
                        }
                        <div className="col-lg-4 col-md-4">
                            <Button name="Assign" />
                        </div>
                    </div>
                </>
            }
            {show?.showReOpenSection &&
                <div className="row mb-4">
                    <div className="col-lg-8 col-md-8">
                        <H5>Why User Wants to Re-open?</H5>
                        <textarea name="reOpenReason" value={data.reOpenReason} onChange={(event) => setData({ ...data, reOpenReason: event.target.value })} className="form-control mt-1" placeholder="Enter Reason..." />
                    </div>
                </div>
            }
            {show?.showRatingSection &&
                <div className="row">
                    <div className="col-lg-8 col-md-8">
                        <div className="col-lg-8 col-md-8">
                            <H5>Give Us Rating :</H5>
                            <div className="rating">
                                <input type="radio" name="rating" value="5" id="5" onChange={(event) => setData({ ...data, rating: event.target.value })} /><label for="5">☆</label>
                                <input type="radio" name="rating" value="4" id="4" onChange={(event) => setData({ ...data, rating: event.target.value })} /><label for="4">☆</label>
                                <input type="radio" name="rating" value="3" id="3" onChange={(event) => setData({ ...data, rating: event.target.value })} /><label for="3">☆</label>
                                <input type="radio" name="rating" value="2" id="2" onChange={(event) => setData({ ...data, rating: event.target.value })} /><label for="2">☆</label>
                                <input type="radio" name="rating" value="1" id="1" onChange={(event) => setData({ ...data, rating: event.target.value })} /><label for="1">☆</label>
                            </div>
                            <textarea className="form-control mt-1 mb-2" value={data.feedback} onChange={(event) => setData({ ...data, feedback: event.target.value })} style={{ color: `${theme === "WHITE" ? "#5F5553" : "#ffffff"}` }} placeholder="User Feedback..."></textarea>
                            <Button name="Close" />
                        </div >
                    </div >
                </div >
            }
            <div className="button_group">
                {((["admin"].includes(userDetail?.userType)) && (fullUrl[5] === "complaint-lookups")) || (fullUrl[5] === "resolved-complaints") &&
                    <>
                        {show?.showRatingSection === false &&
                            <Button name="Re-Open" onClick={() => setShow({ showReOpenSection: true })} />
                        }
                    </>
                }
                {((fullUrl[5] === "department-complaints") && (userDetail?.userType === "department user")) &&
                    <>
                        {show?.showAssignSection === false &&
                            <Button name="Resolve" />
                        }
                    </>
                }
                {((fullUrl[5] === "resolved-complaints") && (userDetail?.userType === "customer care")) &&
                    <>
                        {show?.showRatingSection === false &&
                            <Button name="Close" onClick={() => setShow({ showRatingSection: true })} />
                        }
                    </>
                }
                {((["admin", "customer care"].includes(userDetail?.userType)) && (fullUrl[5] === "complaint-lookups")) || (fullUrl[5] === "department-complaints") &&
                    <>
                        {
                            show.showAssignSection === false &&
                            <Button name="Assign" onClick={() => setShow({ showAssignSection: true })} />
                        }
                    </>
                }
                <Button name="Cancel" onClick={() => dispatch(hideComplaintDetail())} />
            </div>
        </div>
    )
}

export default ComplaintInfoForm;