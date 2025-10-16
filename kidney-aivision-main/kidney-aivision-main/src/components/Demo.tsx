// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Upload, Image, FileText, Sparkles } from "lucide-react";
// import { useRef, useState } from "react";
// import { useToast } from "@/hooks/use-toast";

// const Demo = () => {
//   const [selectedTab, setSelectedTab] = useState<"imaging" | "clinical">(
//     "imaging"
//   );
//   const { toast } = useToast();
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
//   const [processedImage, setProcessedImage] = useState<string | null>(null);
//   const [diagnosis, setDiagnosis] = useState<string | null>(null);
// const [diagnosisMessage, setDiagnosisMessage] = useState<string | null>(null);

//   const fileInputRef = useRef(null);

//   const handleImageUpload = (event: any) => {
//   let file: File | null = null;

//   if (event.target && event.target.files && event.target.files.length > 0) {
//     file = event.target.files[0]; // from input
//   }

//   if (!file) return;

//   if (!file.type.startsWith("image/")) {
//     toast({
//       title: "Invalid file",
//       description: "Please upload an image file.",
//       duration: 3000,
//     });
//     return;
//   }

//   // Save both preview URL and the actual file
//   const imageURL = URL.createObjectURL(file);
//   setSelectedImage(imageURL);
//   setSelectedImageFile(file); // ✅ save file for backend processing

//   toast({
//     title: "Image Selected",
//     description: "Your image has been selected successfully.",
//     duration: 2000,
//   });
// };


//   const handleImageProcessingBackend = async () => {
//   if (!selectedImageFile) {
//     toast({
//       title: "No image selected",
//       description: "Please upload an image first.",
//       duration: 3000,
//     });
//     return;
//   }

//   try {
//     const formData = new FormData();
//     formData.append("file", selectedImageFile);

//     const response = await fetch("http://127.0.0.1:5000/process", {
//       method: "POST",
//       body: formData,
//     });
//     if (!response.ok) throw new Error("Failed to process image");
//     const data = await response.json();
  
//     setProcessedImage(data.processed_image); // base64 string
//     setDiagnosis(data.diagnosis);
//     setDiagnosisMessage(data.message);

//     toast({
//       title: "Image processed",
//       description: "Your image has been processed successfully.",
//       duration: 3000,
//     });
//   } catch (error) {
//     console.error(error);
//     toast({
//       title: "Processing error",
//       description: JSON.stringify(error),
//       duration: 3000,
//     });
//   }
// };



//   const handleClinicalUpload = () => {
//     toast({
//       title: "Demo Mode",
//       description:
//         "This is a demonstration. In production, your clinical data CSV would be analyzed immediately.",
//     });
//   };

//   return (
//     <section id="demo" className="py-24 bg-secondary/30">
//       <div className="container mx-auto px-4 lg:px-8">
//         <div className="text-center mb-16 animate-fade-in-up">
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
//             <Sparkles className="w-4 h-4" />
//             <span>Try It Now</span>
//           </div>
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
//             Live Demo
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
//             Experience our AI-powered diagnostics in action. Upload sample images
//             or clinical data to see instant analysis.
//           </p>
//         </div>

//         {/* Tab selector */}
//         <div className="flex justify-center mb-8">
//           <div className="inline-flex rounded-lg bg-muted p-1 shadow-inner">
//             <button
//               onClick={() => setSelectedTab("imaging")}
//               className={`px-6 py-3 rounded-md font-medium transition-all ${selectedTab === "imaging"
//                 ? "bg-background text-primary shadow-md"
//                 : "text-muted-foreground hover:text-foreground"
//                 }`}
//             >
//               <Image className="w-4 h-4 inline mr-2" />
//               Medical Imaging
//             </button>
//             <button
//               onClick={() => setSelectedTab("clinical")}
//               className={`px-6 py-3 rounded-md font-medium transition-all ${selectedTab === "clinical"
//                 ? "bg-background text-primary shadow-md"
//                 : "text-muted-foreground hover:text-foreground"
//                 }`}
//             >
//               <FileText className="w-4 h-4 inline mr-2" />
//               Clinical Data
//             </button>
//           </div>
//         </div>

//         {/* Demo area */}
//         <div className="max-w-4xl mx-auto">
//           <Card className="p-8 md:p-12 shadow-xl border-2">
//             {selectedTab === "imaging" ? (
//               <div className="space-y-6">
//                 <div className="text-center">
//                   <h3 className="text-2xl font-bold text-foreground mb-2">
//                     Upload CT or Ultrasound Image
//                   </h3>
//                   <p className="text-muted-foreground mb-8">
//                     Supports DICOM, JPEG, PNG formats. Maximum file size: 25MB
//                   </p>
//                 </div>

//                 {/* Upload area */}
//                 <div>
//                   {/* Hidden file input */}
//                   <input
//                     type="file"
//                     accept="image/*"
//                     ref={fileInputRef}
//                     style={{ display: "none" }}
//                     onChange={handleImageUpload}
//                   />

//                   <div
//                     className="border-2 border-dashed border-border rounded-2xl p-12 hover:border-primary/50 transition-colors cursor-pointer bg-secondary/30"
//                     onClick={() => fileInputRef.current.click()} // trigger input on click
//                   >
//                     <div className="text-center">
//                       <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
//                         <Upload className="w-10 h-10 text-primary" />
//                       </div>
//                       <p className="text-lg font-medium text-foreground mb-2">
//                         Drag and drop your image here
//                       </p>
//                       <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
//                       <Button onClick={() => fileInputRef.current.click()} size="lg">
//                         Select Image
//                       </Button>
//                     </div>
//                   </div>

//                   {/* Image Preview */}
//                   {selectedImage && (
//                     <div className="mt-6 text-center">
//                       <p className="mb-2 font-medium text-foreground">Preview:</p>
//                       <img
//                         src={selectedImage}
//                         alt="Preview"
//                         className="mx-auto rounded-xl max-w-xs"
//                       />
//                     </div>
//                   )}
//                 </div>

//                 {/* Sample images */}
//                 <div className="pt-6 border-t border-border">
//                   <p className="text-sm font-medium text-muted-foreground mb-4">
//                     Or try with sample images:
//                   </p>
//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     {["CT Scan", "Ultrasound", "MRI", "X-Ray"].map((type) => (
//                       <button
//                         key={type}
//                         onClick={handleImageUpload}
//                         className="p-4 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-center group"
//                       >
//                         <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-gradient-to-br from-primary to-accent p-2 group-hover:scale-110 transition-transform">
//                           <Image className="w-full h-full text-white" />
//                         </div>
//                         <span className="text-sm font-medium text-foreground">
//                           {type}
//                         </span>
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 <div className="text-center">
//                   <h3 className="text-2xl font-bold text-foreground mb-2">
//                     Upload Clinical Data CSV
//                   </h3>
//                   <p className="text-muted-foreground mb-8">
//                     Include patient features: age, GFR, blood pressure,
//                     creatinine, etc.
//                   </p>
//                 </div>

//                 {/* Upload area */}
//                 <div className="border-2 border-dashed border-border rounded-2xl p-12 hover:border-primary/50 transition-colors cursor-pointer bg-secondary/30">
//                   <div className="text-center">
//                     <div className="mx-auto w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-4">
//                       <FileText className="w-10 h-10 text-accent" />
//                     </div>
//                     <p className="text-lg font-medium text-foreground mb-2">
//                       Drag and drop your CSV file here
//                     </p>
//                     <p className="text-sm text-muted-foreground mb-4">
//                       or click to browse
//                     </p>
//                     <Button onClick={handleClinicalUpload} size="lg">
//                       Select CSV File
//                     </Button>
//                   </div>
//                 </div>

//                 {/* CSV template */}
//                 <div className="pt-6 border-t border-border">
//                   <p className="text-sm font-medium text-muted-foreground mb-4">
//                     Need a template? Download our sample CSV:
//                   </p>
//                   <Button variant="outline" onClick={handleClinicalUpload}>
//                     <FileText className="w-4 h-4 mr-2" />
//                     Download Template
//                   </Button>
//                 </div>
//               </div>
//             )}
//             <Button onClick={handleImageProcessingBackend} className="mt-4  w-[40%] ">Get Processed</Button>
//           </Card>

//           {/* Expected output info */}
//           <Card className="mt-8 p-6 bg-accent/5 border-accent/20">
//             {processedImage && (
//               <div className="mt-6 text-center">
//                 <p className="mb-2 font-medium text-foreground">Processed Image:</p>
//                 <img
//                   src={processedImage}
//                   alt="Processed"
//                   className="mx-auto rounded-xl max-w-xs"
//                 />
//                 <p className="mt-4 font-semibold text-lg">Diagnosis: {diagnosis}</p>
//                 <p className="text-sm text-muted-foreground">{diagnosisMessage}</p>
//               </div>
//             )}
//           </Card>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Demo;
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Image, FileText, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Demo = () => {
  const [selectedTab, setSelectedTab] = useState<"imaging" | "clinical">("imaging");
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [diagnosisMessage, setDiagnosisMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageUpload = (event: any) => {
    let file: File | null = null;

    if (event.target && event.target.files && event.target.files.length > 0) {
      file = event.target.files[0];
    } else if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      file = event.dataTransfer.files[0];
    }

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please upload an image file.",
        duration: 3000,
      });
      return;
    }

    const imageURL = URL.createObjectURL(file);
    setSelectedImage(imageURL);
    setSelectedImageFile(file);

    toast({
      title: "Image Selected",
      description: "Your image has been selected successfully.",
      duration: 2000,
    });
  };

  const handleImageProcessingBackend = async () => {
    if (!selectedImageFile) {
      toast({
        title: "No image selected",
        description: "Please upload an image first.",
        duration: 3000,
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", selectedImageFile);

      const response = await fetch("http://127.0.0.1:5000/process", {
        method: "POST",
        body: formData,
      });
      if (!response.ok) throw new Error("Failed to process image");

      const data = await response.json();

      setProcessedImage(data.processed_image);
      setDiagnosis(data.diagnosis);
      setDiagnosisMessage(data.message);

      toast({
        title: "Image processed",
        description: "Your image has been processed successfully.",
        duration: 3000,
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Processing error",
        description: JSON.stringify(error),
        duration: 3000,
      });
    }
  };

  const handleClinicalUpload = () => {
    toast({
      title: "Demo Mode",
      description:
        "This is a demonstration. In production, your clinical data CSV would be analyzed immediately.",
    });
  };

  // 🧲 Drag & Drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleImageUpload(e);
  };

  return (
    <section id="demo" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Try It Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Live Demo
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience our AI-powered diagnostics in action. Upload sample images
            or clinical data to see instant analysis.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg bg-muted p-1 shadow-inner">
            <button
              onClick={() => setSelectedTab("imaging")}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                selectedTab === "imaging"
                  ? "bg-background text-primary shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Image className="w-4 h-4 inline mr-2" />
              Medical Imaging
            </button>
            <button
              onClick={() => setSelectedTab("clinical")}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                selectedTab === "clinical"
                  ? "bg-background text-primary shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Clinical Data
            </button>
          </div>
        </div>

        {/* Demo area */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 shadow-xl border-2">
            {selectedTab === "imaging" ? (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Upload CT or Ultrasound Image
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    Supports DICOM, JPEG, PNG formats. Maximum file size: 25MB
                  </p>
                </div>

                {/* Upload area with drag and drop */}
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleImageUpload}
                  />

                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-12 transition-colors cursor-pointer ${
                      isDragging
                        ? "border-primary bg-primary/10"
                        : "border-border bg-secondary/30 hover:border-primary/50"
                    }`}
                  >
                    <div className="text-center">
                      <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <Upload className="w-10 h-10 text-primary" />
                      </div>
                      <p className="text-lg font-medium text-foreground mb-2">
                        Drag and drop your image here
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        or click to browse
                      </p>
                      <Button onClick={() => fileInputRef.current?.click()} size="lg">
                        Select Image
                      </Button>
                    </div>
                  </div>

                  {selectedImage && (
                    <div className="mt-6 text-center">
                      <p className="mb-2 font-medium text-foreground">Preview:</p>
                      <img
                        src={selectedImage}
                        alt="Preview"
                        className="mx-auto rounded-xl max-w-xs"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Upload Clinical Data CSV
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    Include patient features: age, GFR, blood pressure,
                    creatinine, etc.
                  </p>
                </div>
                <div className="border-2 border-dashed border-border rounded-2xl p-12 hover:border-primary/50 transition-colors cursor-pointer bg-secondary/30">
                  <div className="text-center">
                    <div className="mx-auto w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <FileText className="w-10 h-10 text-accent" />
                    </div>
                    <p className="text-lg font-medium text-foreground mb-2">
                      Drag and drop your CSV file here
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      or click to browse
                    </p>
                    <Button onClick={handleClinicalUpload} size="lg">
                      Select CSV File
                    </Button>
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={handleImageProcessingBackend}
              className="mt-4 w-[40%]"
            >
              Get Processed
            </Button>
          </Card>

          {/* Processed Output */}
          <Card className="mt-8 p-6 bg-accent/5 border-accent/20">
            {processedImage && (
              <div className="mt-6 text-center">
                <p className="mb-2 font-medium text-foreground">Processed Image:</p>
                <img
                  src={processedImage}
                  alt="Processed"
                  className="mx-auto rounded-xl max-w-xs"
                />
                <p className="mt-4 font-semibold text-lg">Diagnosis: {diagnosis}</p>
                <p className="text-sm text-muted-foreground">{diagnosisMessage}</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Demo;
