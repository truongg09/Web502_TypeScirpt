import axios from "axios";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect } from "react";

type FormValues ={
  title: string;
  price: number;
  category: string;
  year: number;
};

const validate = z.object({
  title: z.string().min(3, "Tên khóa học có ít nhất 3 ký tự"),
  price: z.number().min(100000, "Giá lớn hơn 100000 VNĐ"),
  category: z.string().min(1, "Vui lòng chọn 1 danh mục"),
  year: z.number().min(2025, "Năm lớn hơn 2025")
});

function AddPage() {
  const {id} = useParams();
  const nav = useNavigate();

  const{
    register,
    handleSubmit,
    reset,
    formState: {errors},
  }= useForm<FormValues>({
    resolver: zodResolver(validate),
    defaultValues:{
      price:0,
      year:0
    }
  });

  useEffect(()=>{
    const getDetail = async ()=>{
      try {
        const {data} = await axios.get(`http://localhost:3000/course/${id}`);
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
        await axios.put(`http://localhost:3000/course/${id}`, values);
        toast.success("Cập nhật thành công!");
      }else{
        await axios.post('http://localhost:3000/course', values);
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
        {id? "Cập nhật": "Thêm mới"}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Text input */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Tên khóa học
          </label>
          <input
            {...register("title")}
            type="text"
            id="title"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-red-500">{errors.title?.message}</span>

        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Giá
          </label>
          <input
            {...register("price", {valueAsNumber: true})}
            type="number"
            id="price"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-red-500">{errors.price?.message}</span>

        {/* Select */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Danh mục
          </label>
          <select
          {...register("category")}
            id="category"
            className="w-full border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Javascript">Javascript</option>
            <option value="NodeJs">NodeJs</option>
            <option value="PHP">PHP</option>
          </select>
        </div>
        <span className="text-red-500">{errors.category?.message}</span>

        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Năm
          </label>
          <input
            {...register("year" , {valueAsNumber: true})}
            type="number"
            id="year"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-red-500">{errors.year?.message}</span>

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
