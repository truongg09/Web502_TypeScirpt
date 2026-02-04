import axios from "axios";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect } from "react";

type FormValues ={
  title: string;
  poster: string;
  duration: number;
  category: string;
};
const validate = z.object({
  title: z.string().min(3, "Tên phim ít nhất 3 ký tự"),
  poster: z.string().min(3, "Đường dẫn poster ít nhất 3 kí tự"),
  duration: z.number().min(50, "Thời lượng phim nhiều hơn 50 phút"),
  category: z.string().min(1, "Vui lòng chọn 1 danh mục")
});
function AddPage() {
  const {id} = useParams();
  const nav = useNavigate();

  const{
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<FormValues>({
    resolver: zodResolver(validate),
    defaultValues:{
      duration:0
    }
  });

  useEffect(()=>{
    const getDetail = async ()=>{
      try {
        const {data} = await axios.get(`http://localhost:3000/movies/${id}`);
        reset(data);
      } catch (error) {
        console.log(error);
      }
    };
    if(id) getDetail();
  }, [id]);

  const onSubmit = async (values: FormValues)=>{
    try {
      if(id){
        await axios.put(`http://localhost:3000/movies/${id}`, values);
        toast.success("Cập nhật thành công!");
      }else{
        await axios.post("http://localhost:3000/movies", values);
        toast.success("Thêm mới thành công!");
      }
      nav('/list');
    } catch (error) {
      toast.error("Có lỗi xảy ra!");
      console.log(error);
    }
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        {id? "Cập nhật phim": "Thêm phim"}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Tên phim
          </label>
          <input
            {...register("title")}
            type="text"
            id="title"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-red-500">{errors.title?.message}</span>
        </div>

        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Ảnh bìa
          </label>
          <input
            {...register("poster")}
            type="text"
            id="poster"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-red-500">{errors.poster?.message}</span>
        </div>

        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Thời lượng
          </label>
          <input
            {...register("duration", {valueAsNumber: true})}
            type="number"
            id="duration"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-red-500">{errors.duration?.message}</span>
        </div>

        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Danh mục
          </label>
          <select 
            {...register("category")}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">--- Chọn danh mục ---</option>
              <option value="Hành động">Hành động</option>
              <option value="Kinh dị">Kinh dị</option>
              <option value="Tâm lý">Tâm lý</option>
            </select>
          <span className="text-red-500">{errors.category?.message}</span>
        </div>


        {/* Submit button */}
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddPage;
