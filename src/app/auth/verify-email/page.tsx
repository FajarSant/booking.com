export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">Verifikasi Email</h1>
        <p className="mb-4">
          Terima kasih telah mendaftar! Silakan cek inbox email Anda dan klik link
          konfirmasi untuk mengaktifkan akun.
        </p>
        <p className="text-sm text-gray-500">
          Jika tidak menerima email dalam beberapa menit, cek folder spam atau minta kirim ulang.
        </p>
      </div>
    </div>
  );
}
