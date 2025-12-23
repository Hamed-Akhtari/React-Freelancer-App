import { useForm } from "react-hook-form";
import TextField from "../../../shared/components/ui/TextField";
import RHFSelect from "../../../shared/components/ui/RHFSelect";
import Loading from "../../../shared/components/ui/Loading";
import useCreateCategory from "../hooks/useCreateCategory";
import useEditCategory from "../hooks/useEditCategory";

const categoryTypes = [
  {
    value: "project",
    label: "پروژه",
  },
  {
    value: "post",
    label: "پست",
  },
  {
    value: "comment",
    label: "کامنت",
  },
  {
    value: "ticket",
    label: "تیکت",
  },
];

function CreateCategoryForm({ onClose, categoryToEdit = {} }) {
  const { _id: editId } = categoryToEdit;
  const isEditSession = Boolean(editId);

  const { title, description, englishTitle, type } = categoryToEdit;
  let editValues = {};
  if (isEditSession) {
    editValues = {
      title,
      description,
      englishTitle,
      type,
    };
  }

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({ defaultValues: editValues });

  const { isCreating, createCategory } = useCreateCategory();
  const { isEditing, editCategory } = useEditCategory();
  const onSubmit = (data) => {
    const newCategory = {
      ...data,
    };
    if (isEditSession) {
      editCategory(
        { id: editId, newCategory },
        {
          onSuccess: () => {
            onClose();
            reset();
          },
        }
      );
    } else {
      createCategory(newCategory, {
        onSuccess: () => {
          onClose();
          reset();
        },
      });
    }
  };

  const isPending = isEditSession ? isEditing : isCreating;
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-8 mb-8 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:mb-0">
        <TextField
          label="عنوان"
          name="title"
          register={register}
          required
          validationSchema={{
            required: "عنوان ضروری است",
            minLength: {
              value: 10,
              message: "طول عنوان نامعتبر است (کمتر از 10 نباشد)",
            },
          }}
          errors={errors}
        />

        <TextField
          label="عنوان انگلیسی"
          name="englishTitle"
          register={register}
          required
          className={"ltr"}
          validationSchema={{
            required: "عنوان انگلیسی ضروری است",
            minLength: {
              value: 10,
              message: "طول عنوان انگلیسی نامعتبر است (کمتر از 10 نباشد)",
            },
          }}
          errors={errors}
        />
        <TextField
          label="توضیحات"
          name="description"
          register={register}
          required
          validationSchema={{
            required: "توضیحات ضروری است",
            minLength: {
              value: 10,
              message: "طول توضیحات نامعتبر است (کمتر از 10 نباشد)",
            },
          }}
          errors={errors}
        />
        <RHFSelect
          label="نوع دسته بندی"
          name="type"
          register={register}
          options={categoryTypes}
        />
      </div>
      <div className="flex justify-center">
        {isPending ? (
          <Loading />
        ) : (
          <button type="submit" className="btn btn--primary w-full lg:w-lg">
            تائید
          </button>
        )}
      </div>
    </form>
  );
}

export default CreateCategoryForm;
