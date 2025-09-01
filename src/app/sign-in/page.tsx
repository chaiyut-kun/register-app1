"use client";
import React, {
  ChangeEvent,
  ChangeEventHandler,
  ReactNode,
  useEffect,
  useState,
} from "react";
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Box,
  Grid,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import { Button } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { provinces } from "./Provinces";
import { ConstructionOutlined, Email } from "@mui/icons-material";
import { Dayjs } from "dayjs";



function SignIn() {
  type genderType = "Male" | "Female" | "Other"
  
  // username Password state
  const [firstName, setFirstName] = useState("");
  const [sirName, setSirName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState<genderType>("Male");
  const [province, setProvince] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [birthDate, setBirthDate] = useState("");

  // password Error
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [passwordErrorTxt, setPasswordErrorTxt] = useState("");
  // email error
  const [isValidEmail, setIsdValidEmail] = useState(false);
  const [emailErrorTxt, setEmailErrorTxt] = useState("");
  // for password visibility
  const [showPassword, setShowPassword] = useState(false);
  // Sign-in Click
  const [isClickSignIn, setIsClickSignIn] = useState(false);
  // Province

  // events handles
  const handleClickShowPassword = () => setShowPassword((show) => !show);

  function OnSignInCick() {
    console.log("You Clicked Sign In");
    console.log(isClickSignIn);
    setIsClickSignIn((click) => !click);
  }

  const handleChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value as string)
  }
  const handleChangePassword = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value as string)
  }
  const handleChangeBirthDate = (e: Dayjs | null) => {
    setBirthDate(e ? e.format("YYYY-MM-DD") : "");
  }
  const handleChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value as string)
  }
  const handleChangeAddress = (e: ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value as string)
  }
  const handleChangeFirstName = (e: ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value as string)
  }
  const handleChangeSirName = (e: ChangeEvent<HTMLInputElement>) => {
    setSirName(e.target.value as string)
  }
  const handleChangeZipcode = (e: ChangeEvent<HTMLInputElement>) => {
    setZipcode(e.target.value as string)
  }

  const handleChangeGender = (e: SelectChangeEvent) => {
    setGender(e.target.value as genderType);
  };

  // provinces
  const handleChangeProvince = (e: SelectChangeEvent) => {
    setProvince(e.target.value as string);
  };

  // effect on sign-in click
  useEffect(() => {
    
    try {

      if (isClickSignIn) {

      
      // password checking
      const rePassword = /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>]{8,}$/
      const reEmail = /^[A-Za-z0-9@.]{4,}$/
      if (!rePassword.test(email)) {
        setPasswordErrorTxt("Password must be at least 8 characters long, contains number characters (upper and lower) and special characters");
        setIsPasswordValid(true);
        console.log(isPasswordValid);
        
        
      }
      if (!reEmail.test(email)){
        setIsdValidEmail(true)
        setEmailErrorTxt("Email must contains characters, @ and domain")
      }
      else {
        setIsdValidEmail(true)
        setIsPasswordValid(false);
        setPasswordErrorTxt("");
        setEmailErrorTxt("");

        console.log(rePassword.test(email));
        
        
        LoggerInput({
          email,
          password,
          phone,
          zipcode,
          address,
          gender,
          birthDate,
          firstName,
          province,
          sirName,

        })
        
      }
      }
    } catch (error) {
      console.log("Error!:", error);
    }
  }, [isClickSignIn]);


  return (
    <Card sx={{ maxWidth: 400, margin: "auto", my: 4 }}>
      <CardHeader>
        <h1 color="#000">Helloworld</h1>
      </CardHeader>
      <CardContent>
        
        <InputComponent label="Email" onChange={handleChangeEmail} helper={emailErrorTxt} error={isValidEmail} value={email} fullWidth required></InputComponent>

        <FormControl sx={{ mt: 2 }} variant="outlined" fullWidth>
          <InputLabel htmlFor="outlined-adornment-password" required>
            Password
          </InputLabel>
          <OutlinedInput 
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
            onChange={handleChangePassword}
          />
          <FormHelperText error={isPasswordValid}>
            {isPasswordValid ? passwordErrorTxt: ""}
          </FormHelperText>
        </FormControl>

        <Grid container spacing={2}>
          <Grid size={6}>
            <InputComponent label="First name" onChange={handleChangeFirstName}></InputComponent>
          </Grid>
          <Grid size={6}>
            <InputComponent label="Sir name" onChange={handleChangeSirName}></InputComponent>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid size={6}>
            {/* Date picker Birth date */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DatePicker"]} sx={{ paddingTop: 0 }}>
                <Box sx={{ width: "100%" }}>
                  <DatePicker label="Birth date" sx={{ width: "100%" }} onChange={handleChangeBirthDate}/>
                </Box>
              </DemoContainer>
            </LocalizationProvider>
          </Grid>

          {/* Gender */}
          <Grid size={6}>
            <Box sx={{ width: "100%" }}>
              <FormControl fullWidth>
                <InputLabel id="gender-select-label">Gender</InputLabel>
                <Select
                  labelId="gender-select-label"
                  id="gender-select"
                  value={gender}
                  label="Gender"
                  onChange={handleChangeGender}
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Grid>
        </Grid>
        {/* Address */}

        {/* address */}
        {/* Province [API] */}
        <Grid container spacing={2}>
          <Grid size={6}>
            <InputComponent label="Address" onChange={handleChangeAddress} required></InputComponent>
          </Grid>
          <Grid size={6} sx={{ mt: 2 }}>
            <FormControl fullWidth>
              <InputLabel id="provinces-select-label">Provinces</InputLabel>
              <Select
                labelId="provinces-select-label"
                id="provinces-select"
                value={province}
                label="Provinces"
                onChange={handleChangeProvince}
              >
                {provinces.map((province, index) => (
                  <MenuItem key={index} value={province}>
                    {province}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* zipcode */}
        {/* phone */}
        <Grid container spacing={2}>
          <Grid size={6}>
            <InputComponent label="zipcode" onChange={handleChangeZipcode}></InputComponent>
          </Grid>
          <Grid size={6}>
            <InputComponent label="phone" onChange={handleChangePhone}></InputComponent>
          </Grid>
        </Grid>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={OnSignInCick}
          fullWidth
        >
          Sign In
        </Button>
      </CardContent>
    </Card>
  );
}

interface UserData{
  email: string
  password: string
  firstName: string
  sirName: string
  birthDate: string
  gender: "Male" | "Female" | "Other"
  address: string
  province: string
  zipcode: string
  phone: string
  
}

// type and interface
type Address = Record<"address" | "province" | "zipcode" | "phone", string>;

interface InputComponentProps {
  label: string;
  onChange?: ChangeEventHandler<HTMLElement>;
  value?: string;
  required?: boolean;
  fullWidth?: boolean;
  helper?: string
  error?: boolean
}

export function LoggerInput(args: UserData){
  Object.entries(args).forEach(([key, value]) => {
    console.log(`Your ${key} is ${value}`);
  });
}

export function InputComponent({
  label,
  onChange,
  value,
  required,
  fullWidth,
  helper,
  error
}: InputComponentProps) {
  return (
    <FormControl sx={{ mt: 2 }} variant="outlined" fullWidth={fullWidth}>
      <InputLabel htmlFor={`outlined-adornment-${label}`} required={required}>
        {label}
      </InputLabel>
      <OutlinedInput
        id={`outlined-adornment-${label}`}
        label={label}
        value={value}
        onChange={onChange}
        required={required}
      />

    <FormHelperText error={error}>
      {error ? helper: ""}
    </FormHelperText>
      
    </FormControl>

  );
}

export default SignIn;
