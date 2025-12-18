const otpVerificationTemplate = (userName,otp)=>{
    return(  `<!DOCTYPE html>
                     <html lang="en">
                     <head>
                     <meta charset="UTF-8" />
                     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                     <title>OTP Verification</title>
                     <script src="https://cdn.tailwindcss.com"></script>
                     </head>
                     <body className="bg-gray-100 flex items-center justify-center min-h-screen">

                     <div className="bg-white max-w-lg w-full shadow-lg rounded-xl overflow-hidden">
                        <!-- Header -->
                        <div className="bg-sky-500 text-white text-center py-6">
                           <h1 className="text-2xl font-bold">email</h1>
                           <p className="text-sm opacity-90">Email Verification</p>
                        </div>

                        <!-- Body -->
                        <div className="p-8">
                           <h2 className="text-xl font-semibold text-gray-800 mb-4">Hi ${userName} Verify your email</h2>
                           <p className="text-gray-600 mb-6">
                           Use the one-time password (OTP) below to verify your email address for
                           <span className="font-semibold">email</span>.
                           </p>

                           <!-- OTP Box -->
                           <div className="border-2 border-dashed border-gray-300 rounded-lg text-center py-6 mb-6">
                           <p className="text-3xl font-mono tracking-widest font-bold text-gray-900">
                              ${otp}
                           </p>
                           <p className="text-gray-500 text-sm mt-2">
                              This code expires in  minutes.
                           </p>
                           </div>

                           <!-- Button -->
                           <button>
                           <a href="#" className="block w-full text-center bg-sky-500 text-white font-semibold py-3 rounded-lg hover:bg-sky-600 transition">
                           Verify & Continue
                           </a></button>

                           <!-- Note -->
                           <p className="mt-6 text-xs text-gray-500 text-center">
                           If you didn’t request this, you can safely ignore this email.
                           Do not share your code with anyone.
                           </p>
                        </div>

                        <!-- Footer -->
                        <div className="bg-gray-50 text-center py-4 text-sm text-gray-500">
                           <p>Sent by {{APP_NAME}} • <a href="{{APP_URL}}" class="underline">{{APP_URL}}</a></p>
                           <p className="mt-1">© {{YEAR}} {{APP_NAME}}. All rights reserved.</p>
                        </div>
                     </div>

                     </body>
                     </html> `)
  
}

module.exports ={otpVerificationTemplate}  