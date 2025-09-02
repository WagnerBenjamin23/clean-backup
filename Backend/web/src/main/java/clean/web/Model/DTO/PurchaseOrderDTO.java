package clean.web.Model.DTO;

import java.util.Date;
import java.util.List;

public class PurchaseOrderDTO {
    private Long userId;
    private Date fecha;
    private List<PurchaseOrderDetailDTO> details;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Date getFecha() {
        return fecha;
    }

    public void setFecha(Date fecha) {
        this.fecha = fecha;
    }

    public List<PurchaseOrderDetailDTO> getDetails() {
        return details;
    }

    public void setDetails(List<PurchaseOrderDetailDTO> details) {
        this.details = details;
    }

    public class PurchaseOrderDetailDTO {
        private Long productId;
        private Integer amount;
        private Double price;

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public Integer getAmount() {
            return amount;
        }

        public void setAmount(Integer amount) {
            this.amount = amount;
        }

        public Double getPrice() {
            return price;
        }

        public void setPrice(Double price) {
            this.price = price;
        }
    }


}
