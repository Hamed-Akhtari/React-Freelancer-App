import { useForm } from "react-hook-form";
import TextField from "../../../shared/components/ui/TextField";
import RHFSelect from "../../../shared/components/ui/RHFSelect";
import { TagsInput } from "react-tag-input-component";
import { useState } from "react";
import DatePickerField from "../../../shared/components/ui/DatePickerField";
import useCategories from "../../../shared/hooks/useCategories";
import useCreateProject from "../hooks/useCreateProject";
import Loading from "../../../shared/components/ui/Loading";
import { thousandSeparator } from "../../../shared/utils/format";
import useEditProject from "../hooks/useEditProject";

function CreateProjectForm({ onClose, projectToEdit = {} }) {
  const { _id: editId } = projectToEdit;
  const isEditSession = Boolean(editId);

  const {
    title,
    description,
    budget,
    category,
    deadline,
    tags: prevTags,
  } = projectToEdit;
  let editValues = {};
  if (isEditSession) {
    editValues = {
      title,
      description,
      budget: thousandSeparator(budget),
      category: category?._id,
    };
  }
  const [tags, setTags] = useState(prevTags || []);
  const [date, setDate] = useState(new Date(deadline));

  const { categories } = useCategories();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({ defaultValues: editValues });

  const { isCreating, createProject } = useCreateProject();
  const { isEditing, editProject } = useEditProject();
  const onSubmit = (data) => {
    const newProject = {
      ...data,
      deadline: new Date(date).toISOString(),
      tags,
    };
    if (isEditSession) {
      editProject(
        { id: editId, newProject },
        {
          onSuccess: () => {
            onClose();
            reset();
          },
        }
      );
    } else {
      createProject(newProject, {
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
          label="توضیحات"
          name="description"
          register={register}
          required
          validationSchema={{
            required: "توضیحات ضروری است",
            minLength: {
              value: 10,
              message: "طول عنوان نامعتبر است (کمتر از 10 نباشد)",
            },
          }}
          errors={errors}
        />
        <TextField
          label="بودجه"
          name="budget"
          register={register}
          required
          validationSchema={{
            required: "بودجه ضروری است",
          }}
          errors={errors}
          placeholder="10,000,000"
          className="text-left ltr"
          formatNumber={true}
        />
        <RHFSelect
          label="دسته بندی"
          name="category"
          register={register}
          options={categories}
        />
        <div>
          <label className="mb-2 block text-secondary-700 text-right">تگ</label>
          <TagsInput
            value={tags}
            onChange={setTags}
            name="tags"
            classNames={"w-full"}
          />
        </div>

        <DatePickerField label="ددلاین پروژه" date={date} setDate={setDate} />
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

export default CreateProjectForm;
