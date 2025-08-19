const otpInputs = document.querySelectorAll(".otp-input");

const OTPLEGTH = 4;
const OTP=new Array(OTPLEGTH).fill("");

otpInputs.forEach((input,index)=>{
    input.addEventListener('input',(e)=>{
        const value = e.target.value;
        OTP[index]=value;
        console.log(OTP,value,index);
        if(OTP[index]!=='' && index < OTPLEGTH-1){
            otpInputs[index+1].focus()
        }
        
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && input.value === "" && index > 0) {
        otpInputs[index - 1].focus();
      }
    });
})

