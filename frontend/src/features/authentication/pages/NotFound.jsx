import { HiArrowRight, HiHome, HiPhone } from "react-icons/hi";
import { GoAlertFill } from "react-icons/go";
import useMoveBack from "../../../shared/hooks/useMoveBack";

function NotFound() {
  const moveBack = useMoveBack();
  return (
    <div className="container xl:max-w-7xl">
      <div className="sm:max-w-sm md:max-w-none flex justify-center mt-10">
        <div className="flex flex-col justify-center">
          <div className="flex flex-col justify-center items-center space-y-4 text-orange-400 mb-8">
            <GoAlertFill className="w-8 h-8" />
            <h1 className="text-xl font-bold text-center mb-5">خطای 404</h1>
            <h2 className="text-l font-bold text-secondary-600">
              صفحه مورد نظر یافت نشد
            </h2>
          </div>
          <ul className="text-secondary-600 mb-8">
            <li className="">آدرس را بررسی کنید</li>
            <li className="">از منو استفاده کنید</li>
          </ul>
          <div className="flex space-x-5 mb-8">
            <button
              onClick={moveBack}
              className="flex item-center gap-x-2 btn btn--secondary"
            >
              <HiArrowRight className="w-5 h-5" />
              <span>برگشت</span>
            </button>
            <button
              onClick={moveBack}
              className="flex item-center gap-x-2 btn btn--primary"
            >
              <HiHome className="w-5 h-5" />
              <span>صفحه اصلی</span>
            </button>
          </div>
          <button className="flex item-center justify-center gap-x-2 text-secondary-600">
            <HiPhone className="w-5 h-5" />
            <span>
              پشتیبانی: <a href="tel:02112345678">12345678-021</a>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
