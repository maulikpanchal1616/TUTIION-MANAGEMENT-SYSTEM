"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Upload, 
  File, 
  X, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  FileText,
  FileIcon
} from "lucide-react"
import { Button } from "./Button"
import { storageApi } from "@/lib/api/storage"

interface FileUploadProps {
  bucket: 'homework' | 'materials'
  onUploadSuccess: (url: string, path: string) => void
  maxSizeMB?: number
  allowedTypes?: string[]
  label?: string
}

export const FileUpload = ({ 
  bucket, 
  onUploadSuccess, 
  maxSizeMB = 5, 
  allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  label = "Upload File"
}: FileUploadProps) => {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    setError(null)
    setSuccess(false)

    if (!selectedFile) return

    // Validation
    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`File size exceeds ${maxSizeMB}MB limit.`)
      return
    }

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Invalid file type. Please upload a PDF or Image.")
      return
    }

    setFile(selectedFile)
  }

  const uploadFile = async () => {
    if (!file) return
    setUploading(true)
    setError(null)

    try {
      const timestamp = Date.now()
      const fileName = `${timestamp}-${file.name}`
      const path = bucket === 'homework' ? `submissions/${fileName}` : `materials/${fileName}`
      
      await storageApi.uploadFile(bucket, path, file)
      
      const url = bucket === 'materials' 
        ? storageApi.getPublicUrl(path)
        : path // For private homework, we store the path and generate signed URL on demand

      setSuccess(true)
      onUploadSuccess(url, path)
      setFile(null)
    } catch (err: any) {
      setError(err.message || "Failed to upload file.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-[2rem] p-10 transition-all cursor-pointer group flex flex-col items-center justify-center text-center ${
          error ? 'border-red-200 bg-red-50/30' : 
          success ? 'border-green-200 bg-green-50/30' : 
          'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept={allowedTypes.join(',')}
        />

        <AnimatePresence mode="wait">
          {!file && !uploading && !success && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto text-slate-400 group-hover:text-indigo-600 transition-colors">
                <Upload className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{label}</p>
                <p className="text-xs text-slate-500 mt-1">Drag and drop or click to browse</p>
                <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">Max {maxSizeMB}MB • PDF, JPG, PNG</p>
              </div>
            </motion.div>
          )}

          {file && !uploading && (
            <motion.div 
              key="selected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-900 truncate max-w-[200px]">{file.name}</p>
                <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                className="p-2 text-slate-400 hover:text-red-500"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {uploading && (
            <motion.div 
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mx-auto" />
              <p className="text-sm font-bold text-indigo-600">Uploading your document...</p>
            </motion.div>
          )}

          {success && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-2"
            >
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
              <p className="text-sm font-bold text-green-600">Upload Complete!</p>
              <p className="text-xs text-slate-500">Your file has been saved successfully.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </motion.div>
      )}

      {file && !uploading && (
        <Button 
          variant="primary" 
          className="w-full py-4 h-14" 
          onClick={(e) => { e.stopPropagation(); uploadFile(); }}
        >
          Confirm and Upload
        </Button>
      )}
    </div>
  )
}
