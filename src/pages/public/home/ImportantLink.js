import React from "react"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { importantLink } from "../../../utilities/importantLink";
import { useSelector } from "react-redux";

const ImportantLink = () => {

    const theme = useSelector((state) => state.darkWhiteThemeToggle.theme);


    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        adaptiveHeight: true,
        pauseOnHover: true,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 3000,
        cssEase: "linear",

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: true,
                    dots: false,
                    autoplay: true,
                    speed: 3000,
                    autoplaySpeed: 3000,
                    cssEase: "linear",

                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2,
                    autoplay: true,
                    speed: 3000,
                    autoplaySpeed: 3000,
                    cssEase: "linear",

                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    return (
        <>
            <div className="imp_link_main">

                <div className="imp_link_inner_main container-fluid"
                    style={{ backgroundColor: `${theme === "WHITE" ? "#E1ECF3" : "#CBCBCB"}` }}
                >

                    <div className="imp_link_heading"
                        style={{ color: `${theme === "WHITE" ? "#394D61" : "#000"}` }}
                    >
                        <h4>Important Link</h4>
                    </div>

                    <div className="imp_link_heading_line">
                        <div className="underline_thik"
                            style={{ backgroundColor: `${theme === "WHITE" ? "#A6CAE2" : "#858282"}` }}

                        ></div>
                        <div className="underline_thin"></div>
                    </div>

                    <div className="row card_main_div">
                        <Slider {...settings}>
                            {importantLink.map((details, index) => {
                                const { name, link, img } = details;
                                return (
                                    <div className="card_main" key={index}>
                                        <div className="img_box">
                                            <div className="img_wrapper">
                                                <img className="img-fluid" src={img} alt={name} />
                                            </div>
                                        </div>
                                        <a href={link} target="_blank" rel="noopener noreferrer">
                                            <h4>{name}</h4>
                                        </a>
                                    </div>

                                )
                            })}
                        </Slider>
                    </div>
                </div>

            </div>

        </>
    );
}
export default ImportantLink