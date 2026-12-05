import Button from "@/components/shared/button/button";
import PageHeader from "@/components/shared/page-header/page-header";

export default function DatabasesPage() {
  return (
    <PageHeader
      title="Databases"
      description="Manage and organize your workspace data."
      action={
        <Button
          label="Add database"
          iconLeft="solar:add-circle-linear"
          disabled
          mobileHide
        />
      }
    />
  );
}
