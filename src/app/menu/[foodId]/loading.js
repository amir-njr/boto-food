export default function Loading() {
  return (
    <div className="p-8 max-w-xl mx-auto bg-gray-50 rounded-xl shadow-md space-y-4 mt-10 animate-pulse">
      <div className="h-6 bg-gray-300 rounded w-3/4"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-300 rounded"></div>
        <div className="h-4 bg-gray-300 rounded w-5/6"></div>
      </div>
      <p className="text-sm text-blue-500 text-center mt-4">
        در حال تولید صفحه و دریافت اطلاعات از سرور...
      </p>
    </div>
  );
}
