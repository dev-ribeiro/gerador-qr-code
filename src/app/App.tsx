import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import QRCode from "react-qr-code";
import { useDownloadQrCode } from "../hooks/useDownloadQrCode";

export default function App() {
  const { register, handleSubmit, watch, reset } = useForm<{ url: string }>();
  const [displayQrcode, setDisplayQrcode] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);
  const { download } = useDownloadQrCode(qrRef);

  const url = watch("url");

  const submit = handleSubmit((data) => {
    console.log(data);
    setDisplayQrcode(true);
  });

  const clear = () => {
    reset();
    setDisplayQrcode(false);
  }

  return (
    <div className="min-h-screen flex-1 flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white flex flex-col items-center w-full max-w-md rounded-lg shadow-lg p-4">
        <form className="w-full flex flex-col gap-2" onSubmit={submit}>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800 text-center mb-2">Gerador de QR Code</h1>
          <input
            type="text"
            placeholder="Digite a URL aqui..."
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("url")}
          />
          {!displayQrcode && (
            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded font-medium transition-colors">
              <span>Gerar QR Code</span>
            </button>
          )}
          {displayQrcode && (
            <button type="button" className="w-full bg-gray-500 hover:bg-gray-600 text-white p-3 rounded font-medium transition-colors" onClick={clear}>
              <span>Limpar</span>
            </button>
          )}
        </form>
        {displayQrcode && (
          <>
            <div ref={qrRef} className="mt-6 p-4 bg-white border border-gray-200 rounded">
              <QRCode value={url} size={200} className="w-full h-auto max-w-[200px]" />
            </div>
            <button type="button" className="mt-3 w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded font-medium transition-colors" onClick={() => download()}>
              <span>Baixar QR Code</span>
            </button>

          </>
        )}
      </div>
    </div>
  )
}